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
# Size optimizations for Release builds
# ---------------------------------------------------------------------------
if(CMAKE_BUILD_TYPE STREQUAL "Release" OR CMAKE_BUILD_TYPE STREQUAL "MinSizeRel")
  # -Oz: optimize aggressively for size instead of speed
  target_compile_options(${PROJECT_NAME} PRIVATE -Oz)
  target_link_options(${PROJECT_NAME} PRIVATE -Oz)

  # Link-Time Optimization: eliminates dead code across translation units
  target_compile_options(${PROJECT_NAME} PRIVATE -flto)
  target_link_options(${PROJECT_NAME} PRIVATE -flto)
endif()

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

  # C++ exception support — use native Wasm exceptions (smaller than JS-based).
  # Supported in Chrome 95+, Firefox 100+, Safari 15.2+ (same baseline as SIMD128).
  "-fwasm-exceptions"

  # Assertions: level 2 for Debug, disabled for Release (saves significant code size).
  "-sASSERTIONS=$<IF:$<CONFIG:Release>,0,2>"

  # Minimum browser versions — must be high enough for Wasm exceptions & SIMD128.
  # Chrome 95+, Firefox 100+, Safari 15.2+ all support these features.
  "-sMIN_CHROME_VERSION=95"
  "-sMIN_FIREFOX_VERSION=100"

  # Target browser main thread and worker/worklet environments.
  "-sENVIRONMENT=web,worker"

  # Expose heap utilities needed at runtime.
  # getExceptionMessage is needed to decode native Wasm exceptions (-fwasm-exceptions).
  "-sEXPORTED_RUNTIME_METHODS=ccall,cwrap,HEAPF32,getExceptionMessage"
)

# Closure Compiler: minify the JS glue code in Release builds.
if(CMAKE_BUILD_TYPE STREQUAL "Release" OR CMAKE_BUILD_TYPE STREQUAL "MinSizeRel")
  target_link_options(${PROJECT_NAME} PRIVATE "--closure" "1")
endif()

# ---------------------------------------------------------------------------
# Output — place .js next to index.html / surge-worklet.js
# ---------------------------------------------------------------------------
set_target_properties(${PROJECT_NAME} PROPERTIES
  SUFFIX ".js"
  RUNTIME_OUTPUT_DIRECTORY "${CMAKE_SOURCE_DIR}/www"
)
