# vi:set sw=2 et:
# Surge XT — Emscripten / WebAssembly target
#
# This target is only included when building with emcmake (see build-wasm.sh).
#
# Output:
#   www/surge-wasm.js   — ES6 module loader
#   www/surge-wasm.wasm — compiled WASM binary (fetched at runtime)
#
# Factory patches & wavetables are preloaded into the Emscripten VFS at /surge-data/.
# SurgeStorage receives "/surge-data" as its datapath and discovers patches_factory/ etc.

project(surge-wasm)

add_executable(${PROJECT_NAME} surgewasm.cpp)

target_link_libraries(${PROJECT_NAME} PRIVATE surge::surge-common)

# WASM SIMD128 — simde translates Surge's SSE2 usage to these instructions.
# All modern browsers (Chrome 91+, Firefox 89+, Safari 16.4+) support SIMD128.
target_compile_options(${PROJECT_NAME} PRIVATE -msimd128)

# ---------------------------------------------------------------------------
# Emscripten link flags
# ---------------------------------------------------------------------------
target_link_options(${PROJECT_NAME} PRIVATE
  # Embind: C++ ↔ JS bindings
  "--bind"

  # Preload factory patches and wavetables into the Emscripten virtual filesystem.
  # Mounted at /surge-data/ — matches the datapath passed to SurgeStorage.
  "SHELL:--preload-file ${CMAKE_SOURCE_DIR}/resources/data/patches_factory@/surge-data/patches_factory"
  "SHELL:--preload-file ${CMAKE_SOURCE_DIR}/resources/data/wavetables@/surge-data/wavetables"

  # Memory: allow growth beyond initial 64 MB (Surge voices + effects need room)
  "-sALLOW_MEMORY_GROWTH=1"
  "-sINITIAL_MEMORY=67108864"

  # Module factory: SurgeModule() returns a Promise<Module>
  # Compatible with both <script type="module"> and AudioWorklet import
  "-sMODULARIZE=1"
  "-sEXPORT_NAME=SurgeModule"
  "-sEXPORT_ES6=1"

  # Load .wasm binary as a separate file via fetch() / locateFile().
  # The worklet passes an absolute wasmUrl from the main thread so this works
  # in both main-thread and AudioWorklet contexts.
  # Avoids the 10 MB base64 embed that SINGLE_FILE=1 produces.
  # "-sSINGLE_FILE=1"

  # No pthreads — simplifies deployment (no SharedArrayBuffer COOP/COEP headers).
  # Re-enable with -sUSE_PTHREADS=1 and add the required HTTP headers for threading.
  "-sUSE_PTHREADS=0"

  # C++ exception support (Surge uses exceptions for error handling)
  "-sDISABLE_EXCEPTION_CATCHING=0"

  # Better runtime diagnostics while stabilizing the browser POC.
  "-sASSERTIONS=2"

  # Generate JS compatible with older embedded Chromium runtimes.
  "-sMIN_CHROME_VERSION=80"
  "-sMIN_FIREFOX_VERSION=68"
  "-sLEGACY_VM_SUPPORT=1"

  # Target browser main thread and worker/worklet environments.
  "-sENVIRONMENT=web,worker"

  # Expose heap utilities for memory introspection during development
  "-sEXPORTED_RUNTIME_METHODS=ccall,cwrap,HEAPF32,getExceptionMessage,decrementExceptionRefcount"
)

# ---------------------------------------------------------------------------
# Output — place .js next to index.html / surge-worklet.js
# ---------------------------------------------------------------------------
set_target_properties(${PROJECT_NAME} PROPERTIES
  SUFFIX ".js"
  RUNTIME_OUTPUT_DIRECTORY "${CMAKE_SOURCE_DIR}/www"
)
