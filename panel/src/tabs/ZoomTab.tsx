import { useState } from "react";
import { evalEx } from "../lib/evalEx.js";

const PRESETS = [
  { id: "slow-push", label: "Slow push (100 → 110)", fromScale: 100, toScale: 110 },
  { id: "punch-in", label: "Punch-in (100 → 115, 6 frames)", fromScale: 100, toScale: 115, durationFrames: 6 },
  { id: "subtle", label: "Subtle (100 → 104)", fromScale: 100, toScale: 104 },
];

export function ZoomTab() {
  const [preset, setPreset] = useState(PRESETS[0]!.id);
  const [status, setStatus] = useState<string>("Phase 4 will wire this to engine.createAdjustmentLayer.");
  const [busy, setBusy] = useState(false);

  const run = async () => {
    setBusy(true);
    try {
      const p = PRESETS.find((x) => x.id === preset)!;
      const result = await evalEx<{ ok: boolean; error?: string }>("applyZoomPreset", { preset: p });
      setStatus(result.ok ? "Adjustment layer added." : `Engine error: ${result.error ?? "unknown"}`);
    } catch (e) {
      setStatus(`Error: ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="col">
      <h3>Auto-zoom adjustment layer</h3>
      <p style={{ color: "var(--fg-muted)" }}>
        Select a range on the timeline, choose a preset, click apply.
      </p>
      <div className="field">
        <label>Preset</label>
        <select value={preset} onChange={(e) => setPreset(e.target.value)}>
          {PRESETS.map((p) => (
            <option key={p.id} value={p.id}>{p.label}</option>
          ))}
        </select>
      </div>
      <button onClick={run} disabled={busy}>Apply zoom</button>
      <p style={{ color: "var(--fg-muted)", fontSize: 11 }}>{status}</p>
    </div>
  );
}
