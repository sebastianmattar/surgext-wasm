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
#include "ModulatorPresetManager.h"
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
    explicit SurgeWasm(PluginLayer *parent, const std::string &dataPath = "")
        : SurgeSynthesizer(parent, dataPath)
    {
    }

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

    void loadPatchByIndexJS(int idx)
    {
        if (idx >= 0 && idx < (int)storage.patch_list.size())
        {
            try
            {
                loadPatch(idx);
            }
            catch (const std::exception &e)
            {
                // Some patches (e.g. with non-ASCII filenames) can trigger
                // filesystem errors in the Emscripten VFS. Swallow the error
                // so the synth remains usable.
            }
        }
    }

    void jogPatchJS(bool increment)
    {
        jogPatch(increment, true);
        int q = patchid_queue.load();
        if (q >= 0)
        {
            try
            {
                loadPatch(q);
            }
            catch (const std::exception &)
            {
            }
            patchid_queue = -1;
        }
    }
    void jogCategoryJS(bool increment)
    {
        jogCategory(increment);
        int q = patchid_queue.load();
        if (q >= 0)
        {
            try
            {
                loadPatch(q);
            }
            catch (const std::exception &)
            {
            }
            patchid_queue = -1;
        }
    }

    // Return the full patch list as JSON: [{"name":"...", "cat":idx}, ...]
    std::string getPatchListJSON() const
    {
        std::string r = "[";
        for (size_t i = 0; i < storage.patch_list.size(); ++i)
        {
            if (i)
                r += ",";
            const auto &p = storage.patch_list[i];
            // Escape double-quotes in patch name
            std::string safeName;
            for (char c : p.name)
            {
                if (c == '"')
                    safeName += "\\\"";
                else if (c == '\\')
                    safeName += "\\\\";
                else
                    safeName += c;
            }
            r += "{\"name\":\"" + safeName + "\",\"cat\":" + std::to_string(p.category) + "}";
        }
        r += "]";
        return r;
    }

    // Return category list as JSON: [{"name":"...", "id":idx}, ...]
    std::string getCategoryListJSON() const
    {
        std::string r = "[";
        for (size_t i = 0; i < storage.patch_category.size(); ++i)
        {
            if (i)
                r += ",";
            const auto &c = storage.patch_category[i];
            std::string safeName;
            for (char ch : c.name)
            {
                if (ch == '"')
                    safeName += "\\\"";
                else if (ch == '\\')
                    safeName += "\\\\";
                else
                    safeName += ch;
            }
            r += "{\"name\":\"" + safeName + "\",\"id\":" + std::to_string(i) + "}";
        }
        r += "]";
        return r;
    }

    std::string getCurrentPatchName() const
    {
        return storage.getPatch().name;
    }

    int getCurrentPatchIndex() const { return patchid; }
    int getCurrentCategoryIndex() const { return current_category_id; }
    int getPatchCount() const { return (int)storage.patch_list.size(); }

    // Parameters ----------------------------------------------------------
    // Set a parameter by its synth-side integer ID (0-indexed).
    // value01 is normalised 0..1.
    void setParamById(int synthSideId, float value01)
    {
        SurgeSynthesizer::ID id;
        if (fromSynthSideId(synthSideId, id))
            setParameter01(id, value01);
    }

    // Read a parameter's normalised value (0..1) by synth-side ID.
    float getParameter01JS(int synthSideId) const
    {
        if (synthSideId >= 0 && synthSideId < (int)storage.getPatch().param_ptr.size())
        {
            auto *p = storage.getPatch().param_ptr[synthSideId];
            if (p)
                return p->get_value_f01();
        }
        return 0.f;
    }

    // Return all parameter metadata as JSON.
    // Each entry: { "id": <synthSideId>, "ui": "<connector id>",
    //               "name": "<full name>", "val": <0..1>, "vt": "float"|"int"|"bool" }
    std::string getParamListJSON() const
    {
        std::string r = "[";
        bool first = true;
        for (int i = 0; i < n_total_params; ++i)
        {
            auto *p = storage.getPatch().param_ptr[i];
            if (!p)
                continue;

            // Build ui_identifier (connector ID)
            std::string ui(p->ui_identifier);
            // Skip params without a connector ID
            if (ui.empty())
                continue;

            if (!first)
                r += ",";
            first = false;

            // Escape strings for JSON
            auto escape = [](const std::string &s) {
                std::string out;
                for (char c : s)
                {
                    if (c == '"')
                        out += "\\\"";
                    else if (c == '\\')
                        out += "\\\\";
                    else
                        out += c;
                }
                return out;
            };

            std::string name = p->get_full_name();
            const char *vt = "float";
            if (p->valtype == vt_int)
                vt = "int";
            else if (p->valtype == vt_bool)
                vt = "bool";

            r += "{\"id\":" + std::to_string(i);
            r += ",\"ui\":\"" + escape(ui) + "\"";
            r += ",\"name\":\"" + escape(name) + "\"";
            r += ",\"val\":" + std::to_string(p->get_value_f01());
            r += ",\"vt\":\"" + std::string(vt) + "\"";
            r += ",\"ct\":" + std::to_string(p->ctrltype) + "}";
        }
        r += "]";
        return r;
    }

    // DSP -----------------------------------------------------------------
    void processJS() { SurgeSynthesizer::process(); }
    void allNotesOffJS() { SurgeSynthesizer::allNotesOff(); }

    // Macros --------------------------------------------------------------
    float getMacro01(int macroNum) const
    {
        if (macroNum < 0 || macroNum >= n_customcontrollers)
            return 0.f;
        return getMacroParameter01(macroNum);
    }

    void setMacro01(int macroNum, float val)
    {
        if (macroNum < 0 || macroNum >= n_customcontrollers)
            return;
        setMacroParameter01(macroNum, val);
    }

    std::string getMacroListJSON() const
    {
        auto escape = [](const char *s) {
            std::string out;
            for (; *s; ++s)
            {
                if (*s == '"')
                    out += "\\\"";
                else if (*s == '\\')
                    out += "\\\\";
                else
                    out += *s;
            }
            return out;
        };
        std::string r = "[";
        for (int i = 0; i < n_customcontrollers; ++i)
        {
            if (i)
                r += ",";
            r += "{\"index\":" + std::to_string(i);
            r += ",\"label\":\"" +
                 escape(storage.getPatch().CustomControllerLabel[i]) + "\"";
            r += ",\"val\":" + std::to_string(getMacroParameter01(i));
            r += "}";
        }
        r += "]";
        return r;
    }

    // Metadata ------------------------------------------------------------
    std::string getVersion() const { return Surge::Build::FullVersionStr; }
    int getBlockSize() const { return BLOCK_SIZE; }

    // Modulator presets ---------------------------------------------------

    // Return factory modulator presets as JSON:
    // [{"name":"LFO","path":"LFO","parentPath":"",
    //   "presets":[{"name":"Noise","path":"/surge-data/modulator_presets/LFO/Noise.modpreset"},...]}]
    std::string getModulatorPresetsJSON() const
    {
        auto escape = [](const std::string &s) {
            std::string out;
            for (char c : s)
            {
                if (c == '"')
                    out += "\\\"";
                else if (c == '\\')
                    out += "\\\\";
                else
                    out += c;
            }
            return out;
        };

        auto cats =
            const_cast<SurgeWasm *>(this)->storage.modulatorPreset->getPresets(
                &const_cast<SurgeWasm *>(this)->storage,
                Surge::Storage::ModulatorPreset::PresetScanMode::FactoryOnly);

        std::string r = "[";
        for (size_t i = 0; i < cats.size(); ++i)
        {
            if (i)
                r += ",";
            const auto &cat = cats[i];
            r += "{\"name\":\"" + escape(cat.name) + "\"";
            r += ",\"path\":\"" + escape(cat.path) + "\"";
            r += ",\"parentPath\":\"" + escape(cat.parentPath) + "\"";
            r += ",\"presets\":[";
            for (size_t j = 0; j < cat.presets.size(); ++j)
            {
                if (j)
                    r += ",";
                const auto &pr = cat.presets[j];
                r += "{\"name\":\"" + escape(pr.name) + "\"";
                r += ",\"path\":\"" + escape(pr.path.string()) + "\"}";
            }
            r += "]}";
        }
        r += "]";
        return r;
    }

    // FX slots ---------------------------------------------------------------

    // Return per-slot FX type info + current selected slot as JSON:
    // { "currentSlot": 0, "slots": [{"type":0,"name":"A Insert FX 1","acronym":"OFF"}, ...] }
    std::string getFxSlotsJSON() const
    {
        auto &patch = storage.getPatch();

        std::string r = "{\"currentSlot\":";
        r += std::to_string(patch.dawExtraState.editor.current_fx);
        r += ",\"slots\":[";

        for (int i = 0; i < n_fx_slots; ++i)
        {
            if (i)
                r += ",";
            int t = patch.fx[i].type.val.i;
            if (t < 0)
                t = 0;
            if (t >= n_fx_types)
                t = 0;

            r += "{\"type\":" + std::to_string(t);
            r += ",\"name\":\"";
            r += fxslot_names[i];
            r += "\",\"acronym\":\"";
            r += fx_type_acronyms[t];
            r += "\"}";
        }
        r += "]}";
        return r;
    }

    // Select which FX slot is active (affects which params are displayed).
    void selectFxSlotJS(int slot)
    {
        if (slot >= 0 && slot < n_fx_slots)
        {
            storage.getPatch().dawExtraState.editor.current_fx = slot;
        }
    }

    // Load a modulator preset by filesystem path into scene/lfo.
    // Returns true on success.
    bool loadModulatorPresetJS(const std::string &path, int scene, int lfo)
    {
        try
        {
            storage.modulatorPreset->loadPresetFrom(fs::path(path), &storage, scene, lfo);
            return true;
        }
        catch (const std::exception &)
        {
            return false;
        }
    }
};

// ---------------------------------------------------------------------------
// Factory — equivalent to surgepy's createSurge().
// ---------------------------------------------------------------------------
SurgeWasm *createSurge(float sampleRate)
{
    if (!g_wasmLayer)
        g_wasmLayer = std::make_unique<WasmPluginLayer>();

    // Pass the VFS mount point where --preload-file places factory data.
    auto *s = new SurgeWasm(g_wasmLayer.get(), "/surge-data");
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

    // processAudioThreadOpsWhenAudioEngineUnavailable triggers the PatchDB scan
    // which calls last_write_time on every factory patch.  Emscripten's VFS can
    // fail on filenames with non-ASCII characters (e.g. µcomputer.fxp), so guard
    // against filesystem_error here to keep the synth usable.
    try
    {
        s->processAudioThreadOpsWhenAudioEngineUnavailable(true);
    }
    catch (const std::exception &)
    {
        // Patch database may be incomplete but the synth is still functional.
    }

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
        .function("loadPatch",          &SurgeWasm::loadPatchJS)
        .function("loadPatchByIndex",   &SurgeWasm::loadPatchByIndexJS)
        .function("jogPatch",           &SurgeWasm::jogPatchJS)
        .function("jogCategory",        &SurgeWasm::jogCategoryJS)
        .function("getPatchListJSON",   &SurgeWasm::getPatchListJSON)
        .function("getCategoryListJSON",&SurgeWasm::getCategoryListJSON)
        .function("getCurrentPatchName",&SurgeWasm::getCurrentPatchName)
        .function("getCurrentPatchIndex",&SurgeWasm::getCurrentPatchIndex)
        .function("getCurrentCategoryIndex",&SurgeWasm::getCurrentCategoryIndex)
        .function("getPatchCount",      &SurgeWasm::getPatchCount)
        .function("setParamById",       &SurgeWasm::setParamById)
        .function("getParameter01",    &SurgeWasm::getParameter01JS)
        .function("getParamListJSON",  &SurgeWasm::getParamListJSON)
        // Macros
        .function("getMacro01",        &SurgeWasm::getMacro01)
        .function("setMacro01",        &SurgeWasm::setMacro01)
        .function("getMacroListJSON",  &SurgeWasm::getMacroListJSON)
        // FX slots
        .function("getFxSlotsJSON",    &SurgeWasm::getFxSlotsJSON)
        .function("selectFxSlot",      &SurgeWasm::selectFxSlotJS)
        // Modulator presets
        .function("getModulatorPresetsJSON", &SurgeWasm::getModulatorPresetsJSON)
        .function("loadModulatorPreset",     &SurgeWasm::loadModulatorPresetJS)
        // Metadata
        .function("getVersion",     &SurgeWasm::getVersion)
        .function("getBlockSize",   &SurgeWasm::getBlockSize);

    function("createSurge", &createSurge, allow_raw_pointers());
}
