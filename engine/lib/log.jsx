// Append-only log to ~/AutoEditAI/engine.log. Best-effort; never throws.
$.global.AutoEditAILog = (function () {
    var logFile = null;
    try {
        var dir = new Folder(Folder.userData.fsName + "/AutoEditAI");
        if (!dir.exists) dir.create();
        logFile = new File(dir.fsName + "/engine.log");
    } catch (e) { logFile = null; }

    function write(level, msg) {
        if (!logFile) return;
        try {
            logFile.encoding = "UTF-8";
            logFile.open("a");
            logFile.writeln("[" + new Date().toUTCString() + "] " + level + " " + msg);
            logFile.close();
        } catch (e) {}
    }

    return {
        info: function (m) { write("INFO", String(m)); },
        warn: function (m) { write("WARN", String(m)); },
        error: function (m) { write("ERR ", String(m)); }
    };
})();
