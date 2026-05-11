import { useEffect, useState } from "react";
import { SilenceTab } from "./tabs/SilenceTab.js";
import { ZoomTab } from "./tabs/ZoomTab.js";
import { BRollTab } from "./tabs/BRollTab.js";
import { MographTab } from "./tabs/MographTab.js";
import { loadEngine, evalEx } from "./lib/evalEx.js";

type TabId = "silence" | "zoom" | "broll" | "mograph";

const TABS: { id: TabId; label: string }[] = [
  { id: "silence", label: "Silence" },
  { id: "zoom", label: "Zoom" },
  { id: "broll", label: "B-Roll" },
  { id: "mograph", label: "Mograph" },
];

export function App() {
  const [tab, setTab] = useState<TabId>("silence");
  const [sequenceName, setSequenceName] = useState<string>("(loading…)");
  const [engineReady, setEngineReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        await loadEngine();
        setEngineReady(true);
        const result = await evalEx<{ ok: boolean; name?: string; error?: string }>(
          "getActiveSequenceName",
          {}
        );
        if (result.ok && result.name) setSequenceName(result.name);
        else setSequenceName("(no active sequence)");
      } catch (e) {
        setError((e as Error).message);
      }
    })();
  }, []);

  return (
    <>
      <div className="tabs">
        {TABS.map((t) => (
          <div
            key={t.id}
            className={`tab ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </div>
        ))}
      </div>
      <div className="tab-body">
        {tab === "silence" && <SilenceTab />}
        {tab === "zoom" && <ZoomTab />}
        {tab === "broll" && <BRollTab />}
        {tab === "mograph" && <MographTab />}
      </div>
      <div className="status-bar">
        {error ? (
          <span style={{ color: "var(--danger)" }}>Error: {error}</span>
        ) : (
          <>
            Engine: {engineReady ? "ready" : "loading"} · Sequence: {sequenceName}
          </>
        )}
      </div>
    </>
  );
}
