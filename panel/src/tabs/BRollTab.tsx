import { useState } from "react";
import type { BRollPlanItem } from "@autoeditai/shared";

export function BRollTab() {
  const [plan, setPlan] = useState<BRollPlanItem[]>([]);
  const [status, setStatus] = useState<string>("Phase 5 will wire this to /planBRoll → /higgsfield/batch.");
  const [busy, setBusy] = useState(false);

  const plan_ = async () => {
    setBusy(true);
    setStatus("Not implemented yet — Phase 5.");
    setPlan([]);
    setBusy(false);
  };

  const generate = async () => {
    setBusy(true);
    setStatus("Not implemented yet — Phase 5.");
    setBusy(false);
  };

  return (
    <div className="col">
      <h3>AI B-roll via Higgsfield</h3>
      <p style={{ color: "var(--fg-muted)" }}>
        Plan first; review prompts; then generate. Each clip ~2–5 min.
      </p>
      <div className="row">
        <button onClick={plan_} disabled={busy}>Plan B-roll</button>
        <button className="secondary" onClick={generate} disabled={busy || plan.length === 0}>
          Generate selected
        </button>
      </div>
      <ul style={{ paddingLeft: 16, margin: 0 }}>
        {plan.map((p) => (
          <li key={p.id} style={{ marginBottom: 8 }}>
            <strong>{p.atSec.toFixed(1)}s · {p.durSec}s</strong> — {p.prompt}
          </li>
        ))}
      </ul>
      <p style={{ color: "var(--fg-muted)", fontSize: 11 }}>{status}</p>
    </div>
  );
}
