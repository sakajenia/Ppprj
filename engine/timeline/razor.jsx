// Phase 1 will pick the working implementation (public DOM vs QE DOM) based on testing.
$.global.AutoEditAIRazor = (function () {
    function razorAt(seq, seconds, videoTrackIdx, audioTrackIdx) {
        try {
            app.enableQE();
            var qeSeq = qe.project.getActiveSequence();
            if (!qeSeq) return { ok: false, error: "QE: no active sequence" };
            // QE DOM razor: razor(timecodeString); accepts seconds via .toString() in current versions.
            qeSeq.razor(String(seconds));
            return { ok: true };
        } catch (e) {
            return { ok: false, error: "razorAt: " + e.toString() };
        }
    }

    return { razorAt: razorAt };
})();
