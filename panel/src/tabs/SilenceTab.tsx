import { useState } from "react";
import { getSettings, updateSettings } from "../lib/settings.js";

export function SilenceTab() {
  const [gapMs, setGapMs] = useState(getSettings().silenceGapMs);
  const [fillersText, setFillersText] = useState(getSettings().fillers.join(", "));
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string>("Phase 3 will wire this to the helper.");

  const run = async () => {
    setBusy(true);
    updateSettings({
      silenceGapMs: gapMs,
      fillers: fillersText.split(",").map((s) => s.trim()).filter(Boolean),
    });
    setStatus("Not implemented yet — Phase 3 hooks /analyzeSilence → engine.razorAt + rippleDeleteRange.");
    setBusy(false);
  };

  return (
    <div className="col">
      <h3>Remove silence & filler words</h3>
      <p style={{ color: "var(--fg-muted)" }}>
        Run Premiere's Speech-to-Text on your clip first, then click below.
      </p>
      <div className="field">
        <label>Min gap to remove (ms)</label>
        <input
          type="number"
          value={gapMs}
          min={50}
          step={50}
          onChange={(e) => setGapMs(Number(e.target.value))}
        />
      </div>
      <div className="field">
        <label>Filler words (comma-separated)</label>
        <input
          type="text"
          value={fillersText}
          onChange={(e) => setFillersText(e.target.value)}
        />
      </div>
      <button onClick={run} disabled={busy}>
        Detect & remove
      </button>
      <p style={{ color: "var(--fg-muted)", fontSize: 11 }}>{status}</p>
    </div>
  );
}
