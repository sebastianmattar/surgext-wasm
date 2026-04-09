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
# Package factory data separately with file_packager
# ---------------------------------------------------------------------------
# This creates surge-data.data (binary blob) + surge-data.js (loader stub).
# The main thread fetches surge-data.data independently from the WASM module
# and transfers it to the AudioWorklet, which feeds it to Emscripten's VFS
# via getPreloadedPackage.
echo ""
echo "── Package factory data ────────────────────────────────────────────────"
FILE_PACKAGER="$(dirname "$(which emcc)")/tools/file_packager.py"
if [[ ! -f "$FILE_PACKAGER" ]]; then
  # Fallback: try the common emsdk layout
  FILE_PACKAGER="${EMSDK:-$HOME/emsdk}/upstream/emscripten/tools/file_packager.py"
fi

if [[ -f "$FILE_PACKAGER" ]]; then
  python3 "$FILE_PACKAGER" "$PWD/www/surge-data.data" \
    --preload "$PWD/resources/data/patches_factory@/surge-data/patches_factory" \
    --preload "$PWD/resources/data/wavetables@/surge-data/wavetables" \
    --preload "$PWD/resources/data/modulator_presets@/surge-data/modulator_presets" \
    --js-output="$PWD/www/surge-data.js" \
    --no-node \
    --export-name=SurgeModule
  DATA_SIZE=$(wc -c < "$PWD/www/surge-data.data" | tr -d ' ')
  echo "✅  surge-data.data: $DATA_SIZE bytes"

  # Extract the file-list metadata from the generated surge-data.js so the
  # AudioWorklet can populate the Emscripten VFS without importing the full
  # loader script (which tries to use fetch(), unavailable in worklet scope).
  python3 -c "
import sys, json
text = open(sys.argv[1]).read()
idx = text.rfind('loadPackage(')
if idx == -1:
    print('ERROR: Could not find loadPackage() in surge-data.js', file=sys.stderr)
    sys.exit(1)
start = idx + len('loadPackage(')
end = text.index(');', start)
meta = json.loads(text[start:end])
with open(sys.argv[2], 'w') as f:
    json.dump(meta, f, separators=(',', ':'))
" "$PWD/www/surge-data.js" "$PWD/www/surge-data-meta.json"
  META_SIZE=$(wc -c < "$PWD/www/surge-data-meta.json" | tr -d ' ')
  echo "✅  surge-data-meta.json: $META_SIZE bytes"
else
  echo "❌  file_packager.py not found — factory data will be missing"
  echo "    Expected at: $FILE_PACKAGER"
fi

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
echo "║  Output files:                                                       ║"
echo "║    www/surge-wasm.js        — ES6 module loader                      ║"
echo "║    www/surge-wasm.wasm      — compiled engine binary                 ║"
echo "║    www/surge-data.data      — factory patches & wavetables           ║"
echo "║    www/surge-data-meta.json — file-list metadata for VFS population  ║"
echo "║                                                                      ║"
echo "║  Serve the demo:                                                     ║"
echo "║    cd www && python3 -m http.server 8080                             ║"
echo "║    open http://localhost:8080                                        ║"
echo "╚══════════════════════════════════════════════════════════════════════╝"
