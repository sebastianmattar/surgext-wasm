/*
 * Surge XT — WebAssembly / Emscripten bindings.
 *
 * This file is the WASM equivalent of src/surge-python/surgepy.cpp.
 * It exposes the core Surge DSP engine to JavaScript via Emscripten Embind,
 * requiring no JUCE and no LuaJIT.
 *
 * Build requirements
 * ------------------
 *   emcmake cmake -B build-wasm \
 *     -DSURGE_SKIP_JUCE_FOR_RACK=ON \
 *     -DSURGE_SKIP_LUA=ON \
 *     -DSURGE_BUILD_FX=OFF -DSURGE_BUILD_XT=OFF
 *   cmake --build build-wasm --target surge-wasm
 *
 * JS API (see www/surge-worklet.js for consumer)
 * -----------------------------------------------
 *   import SurgeModule from './surge-wasm.js';
 *   const M     = await SurgeModule();
 *   const synth = M.createSurge(sampleRate);
 *
 *   synth.playNote(channel, midiNote, velocity, detune);
 *   synth.releaseNote(channel, midiNote, velocity);
 *   synth.allNotesOff();
 *   synth.process();                     // advance one BLOCK_SIZE block
 *   const leftView  = synth.getOutputLeft();   // Float32Array view — copy before next process()
 *   const rightView = synth.getOutputRight();
 *   synth.loadPatch(virtualFsPath);      // needs --preload-file in CMakeLists
 *   synth.setParamById(synthSideId, value01);
 *   synth.getVersion();                  // string
 *   synth.getBlockSize();                // int (32 by default)
 *
 * Memory note: createSurge() allocates with `new`. The returned object lives for
 * the duration of the audio session. Call synth.delete() when done if using
 * ALLOW_MEMORY_GROWTH to reclaim heap.
 */

#include <emscripten/bind.h>
#include <emscripten/val.h>

#include <memory>

#include "SurgeSynthesizer.h"
#include "SurgeStorage.h"
#include "version.h"

using namespace emscripten;

// ---------------------------------------------------------------------------
// Plugin layer — no DAW host callbacks required in a browser context.
// ---------------------------------------------------------------------------
class WasmPluginLayer : public SurgeSynthesizer::PluginLayer
{
  public:
    void surgeParameterUpdated(const SurgeSynthesizer::ID & /*id*/, float /*d*/) override {}
    void surgeMacroUpdated(long /*macroNum*/, float /*d*/) override {}
};

static std::unique_ptr<WasmPluginLayer> g_wasmLayer;

// ---------------------------------------------------------------------------
// SurgeWasm — thin subclass adding JS-friendly helpers.
// Mirrors SurgeSynthesizerWithPythonExtensions in surgepy.cpp.
// ---------------------------------------------------------------------------
class SurgeWasm : public SurgeSynthesizer
{
  public:
    explicit SurgeWasm(PluginLayer *parent) : SurgeSynthesizer(parent) {}

    // MIDI ----------------------------------------------------------------
    void playNoteJS(int ch, int note, int vel, int detune)
    {
        playNote(ch, note, vel, detune);
    }

    void releaseNoteJS(int ch, int note, int vel) { releaseNote(ch, note, vel); }

    // Audio output --------------------------------------------------------
    // Returns a typed_memory_view into Surge's internal output buffer.
    // This is a zero-copy view — caller must consume the data before the
    // next call to process(), as the buffer is overwritten each block.
    val getOutputLeft() const
    {
        return val(typed_memory_view(BLOCK_SIZE, output[0]));
    }

    val getOutputRight() const
    {
        return val(typed_memory_view(BLOCK_SIZE, output[1]));
    }

    // Patches -------------------------------------------------------------
    // path is a virtual filesystem path; mount .fxp/.surge files with
    // --preload-file at build time to make them accessible.
    bool loadPatchJS(const std::string &path)
    {
        return loadPatchByPath(path.c_str(), -1, "");
    }

    // Parameters ----------------------------------------------------------
    // Set a parameter by its synth-side integer ID (0-indexed).
    // value01 is normalised 0..1. Use the surgepy patch inspector or the
    // Python bindings to discover parameter IDs.
    void setParamById(int synthSideId, float value01)
    {
        SurgeSynthesizer::ID id;
        if (fromSynthSideId(synthSideId, id))
            setParameter01(id, value01);
    }

    // DSP -----------------------------------------------------------------
    void processJS() { SurgeSynthesizer::process(); }
    void allNotesOffJS() { SurgeSynthesizer::allNotesOff(); }

    // Metadata ------------------------------------------------------------
    std::string getVersion() const { return Surge::Build::FullVersionStr; }
    int getBlockSize() const { return BLOCK_SIZE; }
};

// ---------------------------------------------------------------------------
// Factory — equivalent to surgepy's createSurge().
// ---------------------------------------------------------------------------
SurgeWasm *createSurge(float sampleRate)
{
    if (!g_wasmLayer)
        g_wasmLayer = std::make_unique<WasmPluginLayer>();

    auto *s = new SurgeWasm(g_wasmLayer.get());
    // In browser builds we may not have a patch database loaded, so initialize
    // a deterministic audible patch state directly.
    s->storage.getPatch().init_default_values();
    s->storage.getPatch().update_controls(false, nullptr, true);

    s->setSamplerate(sampleRate);
    s->time_data.tempo = 120;
    s->time_data.ppqPos = 0;
    s->time_data.timeSigNumerator = 4;
    s->time_data.timeSigDenominator = 4;
    s->resetStateFromTimeData();
    s->processAudioThreadOpsWhenAudioEngineUnavailable(true);
    s->audio_processing_active = true;
    return s;
}

// ---------------------------------------------------------------------------
// Embind declarations
// ---------------------------------------------------------------------------
EMSCRIPTEN_BINDINGS(surge_wasm)
{
    class_<SurgeWasm>("SurgeWasm")
        // DSP
        .function("process",        &SurgeWasm::processJS)
        // MIDI
        .function("playNote",       &SurgeWasm::playNoteJS)
        .function("releaseNote",    &SurgeWasm::releaseNoteJS)
        .function("allNotesOff",    &SurgeWasm::allNotesOffJS)
        // Audio buffers
        .function("getOutputLeft",  &SurgeWasm::getOutputLeft)
        .function("getOutputRight", &SurgeWasm::getOutputRight)
        // Patches & params
        .function("loadPatch",      &SurgeWasm::loadPatchJS)
        .function("setParamById",   &SurgeWasm::setParamById)
        // Metadata
        .function("getVersion",     &SurgeWasm::getVersion)
        .function("getBlockSize",   &SurgeWasm::getBlockSize);

    function("createSurge", &createSurge, allow_raw_pointers());
}
