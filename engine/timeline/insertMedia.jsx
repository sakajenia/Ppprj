// Import a media file into the project bin and place it on the timeline at inSec.
$.global.AutoEditAIInsert = (function () {
    function findItemByName(rootItem, name) {
        if (!rootItem || !rootItem.children) return null;
        for (var i = 0; i < rootItem.children.numItems; i++) {
            var it = rootItem.children[i];
            if (it && it.name === name) return it;
            if (it && it.children && it.children.numItems > 0) {
                var inner = findItemByName(it, name);
                if (inner) return inner;
            }
        }
        return null;
    }

    function importAndPlace(filePath, seq, videoTrackIdx, inSec) {
        try {
            var importOk = app.project.importFiles([filePath], true, app.project.rootItem, false);
            if (!importOk) return { ok: false, error: "importFiles returned false for " + filePath };
            // importFiles doesn't return the new item; find by file name.
            var basename = filePath.replace(/^.*[\\\/]/, "");
            var item = findItemByName(app.project.rootItem, basename);
            if (!item) return { ok: false, error: "Could not locate imported clip in bin: " + basename };
            var track = seq.videoTracks[videoTrackIdx];
            if (!track) return { ok: false, error: "video track " + videoTrackIdx + " missing" };
            track.insertClip(item, AutoEditAITime.makeTime(inSec));
            return { ok: true };
        } catch (e) {
            return { ok: false, error: "importAndPlace: " + e.toString() };
        }
    }

    return { importAndPlace: importAndPlace };
})();
