// Create an adjustment layer over a range on a specific video track.
// Phase 1 will validate the path to Premiere's built-in adjustment-layer source clip.
$.global.AutoEditAIAdjustment = (function () {
    function findOrCreateAdjustmentLayerItem() {
        var p = app.project;
        for (var i = 0; i < p.rootItem.children.numItems; i++) {
            var it = p.rootItem.children[i];
            if (it && it.name === "AutoEditAI Adjustment Layer") return it;
        }
        // Premiere has no public DOM call to spawn an adjustment layer; user creates one once via menu in v0.
        return null;
    }

    function createAdjustmentLayer(seq, inSec, outSec, videoTrackIdx) {
        try {
            var src = findOrCreateAdjustmentLayerItem();
            if (!src) {
                return { ok: false, error: "No 'AutoEditAI Adjustment Layer' project item found. Create one via File > New > Adjustment Layer and rename it, or Phase 1 will automate this." };
            }
            var track = seq.videoTracks[videoTrackIdx];
            if (!track) return { ok: false, error: "video track " + videoTrackIdx + " missing" };
            var time = AutoEditAITime.makeTime(inSec);
            track.insertClip(src, time);
            // Trim newly inserted clip to outSec
            var inserted = track.clips[track.clips.numItems - 1];
            if (inserted) {
                inserted.end = AutoEditAITime.makeTime(outSec);
            }
            return { ok: true };
        } catch (e) {
            return { ok: false, error: "createAdjustmentLayer: " + e.toString() };
        }
    }

    return { createAdjustmentLayer: createAdjustmentLayer };
})();
