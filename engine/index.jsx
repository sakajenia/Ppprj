// AutoEditAI ExtendScript engine bundle.
// Loaded once at panel boot via evalScript on the file contents.
// All panel-side calls go through AutoEditAI.dispatch(JSON.stringify({fn, args})) → JSON string.

//@include "lib/json2.jsx"
//@include "lib/log.jsx"
//@include "lib/time.jsx"
//@include "timeline/selection.jsx"
//@include "timeline/razor.jsx"
//@include "timeline/ripple.jsx"
//@include "timeline/adjustment.jsx"
//@include "timeline/effects.jsx"
//@include "timeline/insertMedia.jsx"

$.global.AutoEditAI = (function () {
    var VERSION = "0.0.1";

    function ok(payload) {
        var out = { ok: true };
        if (payload) for (var k in payload) if (payload.hasOwnProperty(k)) out[k] = payload[k];
        return JSON.stringify(out);
    }

    function err(message) {
        AutoEditAILog.error(message);
        return JSON.stringify({ ok: false, error: String(message) });
    }

    var handlers = {
        ping: function (_args) { return { version: VERSION }; },

        getActiveSequenceName: function (_args) {
            var n = AutoEditAISelection.getActiveSequenceName();
            if (n === null) return { ok: false, error: "no active sequence" };
            return { name: n };
        },

        getSequenceMeta: function (_args) {
            var m = AutoEditAISelection.getSequenceMeta();
            if (!m) return { ok: false, error: "no active sequence" };
            return m;
        },

        razorAt: function (args) {
            var seq = AutoEditAISelection.getActiveSequence();
            if (!seq) return { ok: false, error: "no active sequence" };
            return AutoEditAIRazor.razorAt(seq, args.seconds, args.videoTrackIdx || 0, args.audioTrackIdx || 0);
        },

        rippleDeleteRange: function (args) {
            var seq = AutoEditAISelection.getActiveSequence();
            if (!seq) return { ok: false, error: "no active sequence" };
            return AutoEditAIRipple.rippleDeleteRange(seq, args.inSec, args.outSec, args.videoTrackIdx || 0);
        },

        createAdjustmentLayer: function (args) {
            var seq = AutoEditAISelection.getActiveSequence();
            if (!seq) return { ok: false, error: "no active sequence" };
            return AutoEditAIAdjustment.createAdjustmentLayer(seq, args.inSec, args.outSec, args.videoTrackIdx || 3);
        },

        applyZoomPreset: function (args) {
            // Phase 4 will combine createAdjustmentLayer + applyTransformScaleKeyframes from selection.
            return { ok: false, error: "applyZoomPreset not implemented yet (Phase 4)" };
        },

        importAndPlace: function (args) {
            var seq = AutoEditAISelection.getActiveSequence();
            if (!seq) return { ok: false, error: "no active sequence" };
            return AutoEditAIInsert.importAndPlace(args.path, seq, args.videoTrackIdx || 1, args.inSec || 0);
        }
    };

    function dispatch(payloadJson) {
        try {
            var payload = JSON.parse(payloadJson);
            var fn = payload && payload.fn;
            var args = (payload && payload.args) || {};
            var handler = handlers[fn];
            if (!handler) return err("unknown fn: " + fn);
            AutoEditAILog.info("dispatch " + fn);
            var result = handler(args);
            if (result && typeof result === "object" && result.hasOwnProperty("ok")) {
                return JSON.stringify(result);
            }
            return ok(result);
        } catch (e) {
            return err(e.toString());
        }
    }

    return { dispatch: dispatch, version: VERSION };
})();

AutoEditAILog.info("AutoEditAI engine loaded v" + AutoEditAI.version);
"__ENGINE_OK__";
