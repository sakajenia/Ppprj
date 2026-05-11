$.global.AutoEditAISelection = (function () {
    function getActiveSequence() {
        if (!app.project) return null;
        return app.project.activeSequence || null;
    }

    function getActiveSequenceName() {
        var seq = getActiveSequence();
        return seq ? seq.name : null;
    }

    function getSequenceMeta() {
        var seq = getActiveSequence();
        if (!seq) return null;
        return {
            name: seq.name,
            videoTrackCount: seq.videoTracks ? seq.videoTracks.numTracks : 0,
            audioTrackCount: seq.audioTracks ? seq.audioTracks.numTracks : 0
        };
    }

    function getSelectedClipsOnVideoTrack(trackIdx) {
        var seq = getActiveSequence();
        if (!seq) return [];
        var track = seq.videoTracks[trackIdx];
        if (!track) return [];
        var out = [];
        for (var i = 0; i < track.clips.numItems; i++) {
            var c = track.clips[i];
            if (c.isSelected && c.isSelected()) {
                out.push({
                    index: i,
                    name: c.name,
                    startSec: c.start.seconds,
                    endSec: c.end.seconds,
                    durationSec: c.duration.seconds
                });
            }
        }
        return out;
    }

    return {
        getActiveSequence: getActiveSequence,
        getActiveSequenceName: getActiveSequenceName,
        getSequenceMeta: getSequenceMeta,
        getSelectedClipsOnVideoTrack: getSelectedClipsOnVideoTrack
    };
})();
