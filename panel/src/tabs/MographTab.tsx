import { useState } from "react";
import type { MographPlanItem } from "@autoeditai/shared";

export function MographTab() {
  const [plan, setPlan] = useState<MographPlanItem[]>([]);
  const [status, setStatus] = useState<string>("Phase 6 will wire this to /planMograph → /renderMograph (Remotion).");
  const [busy, setBusy] = useState(false);

  const planMograph = async () => {
    setBusy(true);
    setStatus("Not implemented yet — Phase 6.");
    setPlan([]);
    setBusy(false);
  };

  return (
    <div className="col">
      <h3>Motion graphics via Remotion</h3>
      <p style={{ color: "var(--fg-muted)" }}>
        Plan first; review picks; render with alpha; auto-placed on V3.
      </p>
      <div className="row">
        <button onClick={planMograph} disabled={busy}>Plan motion graphics</button>
        <button className="secondary" disabled={busy || plan.length === 0}>
          Render & insert
        </button>
      </div>
      <ul style={{ paddingLeft: 16, margin: 0 }}>
        {plan.map((p) => (
          <li key={p.id} style={{ marginBottom: 8 }}>
            <strong>{p.kind}</strong> @ {p.inSec.toFixed(1)}s ({p.durSec}s)
          </li>
        ))}
      </ul>
      <p style={{ color: "var(--fg-muted)", fontSize: 11 }}>{status}</p>
    </div>
  );
}
