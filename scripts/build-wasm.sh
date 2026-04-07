#!/usr/bin/env bash
# build-wasm.sh — Build Surge XT as a WebAssembly module.
#
# Prerequisites
# -------------
#   1. Install emsdk: https://emscripten.org/docs/getting_started/downloads.html
#      git clone https://github.com/emscripten-core/emsdk.git
#      cd emsdk && ./emsdk install latest && ./emsdk activate latest
#   2. Set EMSDK env var to your emsdk checkout, or source emsdk_env.sh first.
#
# Usage
# -----
#   ./scripts/build-wasm.sh               # Release (default)
#   BUILD_TYPE=Debug ./scripts/build-wasm.sh
#   JOBS=8 ./scripts/build-wasm.sh
#
# Output
# ------
#   www/surge-wasm.js    — ES6 module (load this in the worklet)
#   www/surge-wasm.wasm  — compiled engine binary
#
# To serve the demo locally:
#   cd www && python3 -m http.server 8080
#   open http://localhost:8080

set -euo pipefail

BUILD_TYPE="${BUILD_TYPE:-Release}"
BUILD_DIR="build-wasm"
JOBS="${JOBS:-$(nproc 2>/dev/null || sysctl -n hw.ncpu 2>/dev/null || echo 4)}"

# ---------------------------------------------------------------------------
# Locate emcmake
# ---------------------------------------------------------------------------
if ! command -v emcmake &>/dev/null; then
  if [[ -n "${EMSDK:-}" && -f "$EMSDK/emsdk_env.sh" ]]; then
    # shellcheck source=/dev/null
    source "$EMSDK/emsdk_env.sh"
  elif [[ -f "$HOME/emsdk/emsdk_env.sh" ]]; then
    # Common default clone location: ~/emsdk
    # shellcheck source=/dev/null
    source "$HOME/emsdk/emsdk_env.sh"
  fi

  if ! command -v emcmake &>/dev/null; then
    echo "❌  emcmake not found."
    echo "    Install emsdk and either:"
    echo "      export EMSDK=/path/to/emsdk"
    echo "    or source /path/to/emsdk/emsdk_env.sh"
    echo ""
    echo "    Quick setup example:"
    echo "      git clone https://github.com/emscripten-core/emsdk.git ~/emsdk"
    echo "      cd ~/emsdk && ./emsdk install latest && ./emsdk activate latest"
    echo "      source ~/emsdk/emsdk_env.sh"
    exit 1
  fi
fi

EMCC_VERSION=$(emcc --version | head -1)

# Some environments (sandboxed shells, CI) cannot write to the default
# emsdk cache path. Use a project-local cache unless EM_CACHE is already set.
export EM_CACHE="${EM_CACHE:-$PWD/.emscripten-cache}"
mkdir -p "$EM_CACHE"

echo "✅  Emscripten: $EMCC_VERSION"
echo "📁  Build dir : $BUILD_DIR"
echo "🔧  Build type: $BUILD_TYPE"
echo "⚙️  CPU cores : $JOBS"
echo "🗃️  EM_CACHE  : $EM_CACHE"
echo ""

# ---------------------------------------------------------------------------
# Configure
# ---------------------------------------------------------------------------
echo "── Configure ──────────────────────────────────────────────────────────"
# Size-optimised flags for Release builds
CMAKE_EXTRA_FLAGS=()
if [[ "$BUILD_TYPE" == "Release" ]]; then
  CMAKE_EXTRA_FLAGS+=(
    -DCMAKE_C_FLAGS_RELEASE="-Oz -DNDEBUG -flto -fwasm-exceptions"
    -DCMAKE_CXX_FLAGS_RELEASE="-Oz -DNDEBUG -flto -fwasm-exceptions"
    -DCMAKE_EXE_LINKER_FLAGS_RELEASE="-Oz -flto"
  )
fi
emcmake cmake -B"$BUILD_DIR" \
  -DCMAKE_BUILD_TYPE="$BUILD_TYPE" \
  -DSURGE_SKIP_JUCE_FOR_RACK=ON \
  -DSURGE_SKIP_LUA=ON \
  -DSURGE_BUILD_FX=OFF \
  -DSURGE_BUILD_XT=OFF \
  -DSURGE_BUILD_CLAP=OFF \
  -DSURGE_BUILD_PYTHON_BINDINGS=OFF \
  -DSURGE_BUILD_RS=OFF \
  -DSURGE_BUILD_TESTRUNNER=OFF \
  -DSURGE_SKIP_STANDALONE=ON \
  -DSURGE_SKIP_WERROR=ON \
  -DZSTD_MULTITHREAD_SUPPORT=OFF \
  "${CMAKE_EXTRA_FLAGS[@]}"

# ---------------------------------------------------------------------------
# Build
# ---------------------------------------------------------------------------
echo ""
echo "── Build ──────────────────────────────────────────────────────────────"
cmake --build "$BUILD_DIR" --target surge-wasm --parallel "$JOBS"

# ---------------------------------------------------------------------------
# Post-process JS for embedded browser compatibility
# ---------------------------------------------------------------------------
# Some embedded Chromium runtimes (including certain VS Code integrated browser
# builds) do not parse modern optional-chaining syntax emitted by Emscripten.
# Transpile the generated module to a conservative JS target.
ESBUILD_CMD=""
if command -v esbuild >/dev/null 2>&1; then
  ESBUILD_CMD="esbuild"
elif command -v bunx >/dev/null 2>&1; then
  ESBUILD_CMD="bunx --yes esbuild"
elif command -v npx >/dev/null 2>&1; then
  ESBUILD_CMD="npx --yes esbuild"
fi

if [[ -n "$ESBUILD_CMD" ]]; then
  echo ""
  echo "── Transpile JS (esbuild) ────────────────────────────────────────────"
  eval "$ESBUILD_CMD \"$PWD/www/surge-wasm.js\" \
    --bundle=false \
    --format=esm \
    --target=es2017 \
    --supported:optional-chain=false \
    --supported:nullish-coalescing=false \
    --outfile=\"$PWD/www/surge-wasm.compat.js\" \
    --log-level=error"
  mv "$PWD/www/surge-wasm.compat.js" "$PWD/www/surge-wasm.js"
  echo "✅  Transpiled surge-wasm.js to ES2017 (legacy-safe syntax)"
else
  echo "⚠️  esbuild not found; skipping JS downlevel transpile"
fi

# ---------------------------------------------------------------------------
# Post-process WASM binary with wasm-opt (Binaryen)
# ---------------------------------------------------------------------------
# wasm-opt applies Binaryen's optimizer passes to shrink the binary further.
# Install via: brew install binaryen  /  apt install binaryen  /  npm i -g binaryen
if command -v wasm-opt >/dev/null 2>&1 && [[ "$BUILD_TYPE" == "Release" ]]; then
  echo ""
  echo "── Optimize WASM (wasm-opt) ─────────────────────────────────────────────"
  WASM_SIZE_BEFORE=$(wc -c < "$PWD/www/surge-wasm.wasm" | tr -d ' ')
  wasm-opt -Oz \
    --enable-simd --enable-exception-handling --enable-bulk-memory \
    --enable-mutable-globals --enable-sign-ext --enable-nontrapping-float-to-int \
    "$PWD/www/surge-wasm.wasm" -o "$PWD/www/surge-wasm.wasm"
  WASM_SIZE_AFTER=$(wc -c < "$PWD/www/surge-wasm.wasm" | tr -d ' ')
  echo "✅  wasm-opt: ${WASM_SIZE_BEFORE} → ${WASM_SIZE_AFTER} bytes"
else
  if ! command -v wasm-opt >/dev/null 2>&1; then
    echo "⚠️  wasm-opt not found; skipping WASM binary optimization"
    echo "    Install: brew install binaryen  /  apt install binaryen"
  fi
fi

# ---------------------------------------------------------------------------
# Done
# ---------------------------------------------------------------------------
echo ""
echo "╔══════════════════════════════════════════════════════════════════════╗"
echo "║  ✅  Build complete                                                  ║"
echo "║                                                                      ║"
echo "║  Serve the demo:                                                     ║"
echo "║    cd www && python3 -m http.server 8080                             ║"
echo "║    open http://localhost:8080                                        ║"
echo "║                                                                      ║"
echo "║  Tip: add factory patches to the virtual filesystem by appending     ║"
echo "║  --preload-file resources/data@/resources/data in                    ║"
echo "║  src/surge-wasm/CMakeLists.txt target_link_options.                  ║"
echo "╚══════════════════════════════════════════════════════════════════════╝"
