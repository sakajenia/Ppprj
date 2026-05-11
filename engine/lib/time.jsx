// Premiere uses 254016000000 ticks/sec. Centralize math here to avoid off-by-one frame bugs.
$.global.AutoEditAITime = (function () {
    var TICKS_PER_SECOND = 254016000000;

    function secondsToTicks(seconds) {
        return String(Math.round(seconds * TICKS_PER_SECOND));
    }

    function ticksToSeconds(ticks) {
        return parseFloat(ticks) / TICKS_PER_SECOND;
    }

    function makeTime(seconds) {
        var t = new Time();
        t.seconds = seconds;
        return t;
    }

    function sequenceFps(seq) {
        try {
            return seq.getSettings().videoFrameRate ? (1 / seq.getSettings().videoFrameRate.seconds) : 30;
        } catch (e) { return 30; }
    }

    return {
        secondsToTicks: secondsToTicks,
        ticksToSeconds: ticksToSeconds,
        makeTime: makeTime,
        sequenceFps: sequenceFps,
        TICKS_PER_SECOND: TICKS_PER_SECOND
    };
})();
