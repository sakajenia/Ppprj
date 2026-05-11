// Apply the Transform effect's Scale keyframes to a track item.
// Phase 4 will pin down exact match-name for the public-DOM Transform effect via QE introspection.
$.global.AutoEditAIEffects = (function () {
    var TRANSFORM_MATCH_NAME = "AE.ADBE Transform";

    function applyTransformScaleKeyframes(clip, keyframes) {
        try {
            if (!clip || !clip.components) return { ok: false, error: "clip has no components" };
            var comp = null;
            for (var i = 0; i < clip.components.numItems; i++) {
                var c = clip.components[i];
                if (c && c.matchName === TRANSFORM_MATCH_NAME) { comp = c; break; }
            }
            if (!comp) {
                // attempt to add via QE
                try {
                    app.enableQE();
                    var qeClip = qe.project.getActiveSequence().getVideoTrackAt(clip.trackIndex || 0);
                    qeClip.addVideoEffect(qe.project.getVideoEffectByName("Transform"));
                } catch (e) {}
            }
            // Set keyframes — actual property indices verified in Phase 4.
            if (comp && comp.properties && comp.properties.numItems > 0) {
                for (var k = 0; k < comp.properties.numItems; k++) {
                    var prop = comp.properties[k];
                    if (prop.displayName && prop.displayName.toLowerCase().indexOf("scale") !== -1) {
                        prop.setTimeVarying(true);
                        for (var j = 0; j < keyframes.length; j++) {
                            var kf = keyframes[j];
                            prop.addKey(AutoEditAITime.makeTime(kf.t));
                            prop.setValueAtKey(AutoEditAITime.makeTime(kf.t), kf.scale, true);
                        }
                        break;
                    }
                }
            }
            return { ok: true };
        } catch (e) {
            return { ok: false, error: "applyTransformScaleKeyframes: " + e.toString() };
        }
    }

    return { applyTransformScaleKeyframes: applyTransformScaleKeyframes };
})();
