// Ripple-delete a range [inSec, outSec) on the given video track. Public-DOM-first; QE fallback in Phase 1.
$.global.AutoEditAIRipple = (function () {
    function rippleDeleteRange(seq, inSec, outSec, videoTrackIdx) {
        try {
            var track = seq.videoTracks[videoTrackIdx];
            if (!track) return { ok: false, error: "rippleDeleteRange: track " + videoTrackIdx + " missing" };
            var removed = 0;
            // Iterate from end to start to keep indices stable.
            for (var i = track.clips.numItems - 1; i >= 0; i--) {
                var clip = track.clips[i];
                var cStart = clip.start.seconds;
                var cEnd = clip.end.seconds;
                if (cEnd <= inSec || cStart >= outSec) continue;
                // public-DOM ripple delete: TrackItem.remove(inRipple, alignToVideo)
                clip.remove(1, 1);
                removed++;
            }
            return { ok: true, removedClips: removed };
        } catch (e) {
            return { ok: false, error: "rippleDeleteRange: " + e.toString() };
        }
    }

    return { rippleDeleteRange: rippleDeleteRange };
})();
