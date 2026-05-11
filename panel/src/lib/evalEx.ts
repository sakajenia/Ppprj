// Thin wrapper around UXP's evalScript bridge to ExtendScript.
// In dev/browser mode, evalScript is unavailable; calls resolve to a stub response so the panel still boots.

type EvalScript = (code: string) => Promise<string> | string;

interface UxpHost {
  evalScript: EvalScript;
}

interface UxpModule {
  host?: UxpHost;
  storage?: {
    localFileSystem: {
      getPluginFolder: () => Promise<{ getEntry: (path: string) => Promise<{ read: () => Promise<string> }> }>;
    };
  };
}

function getUxp(): UxpModule | null {
  try {
    // require is injected by the UXP runtime; absent in browser/Vite dev.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const req = (globalThis as any).require as ((m: string) => UxpModule) | undefined;
    if (typeof req !== "function") return null;
    return req("uxp");
  } catch {
    return null;
  }
}

let engineLoaded = false;
let engineLoadPromise: Promise<void> | null = null;

async function readEngineBundle(): Promise<string> {
  const uxp = getUxp();
  if (!uxp || !uxp.storage) {
    throw new Error("UXP storage API unavailable (running outside Premiere?)");
  }
  const folder = await uxp.storage.localFileSystem.getPluginFolder();
  const entry = await folder.getEntry("engine/index.jsx");
  return entry.read();
}

export async function loadEngine(): Promise<void> {
  if (engineLoaded) return;
  if (engineLoadPromise) return engineLoadPromise;

  engineLoadPromise = (async () => {
    const uxp = getUxp();
    if (!uxp?.host?.evalScript) {
      // Browser/dev mode — fake success so the UI renders.
      engineLoaded = true;
      return;
    }
    const bundle = await readEngineBundle();
    const result = await Promise.resolve(uxp.host.evalScript(bundle));
    if (typeof result === "string" && result.startsWith("__ENGINE_ERROR__")) {
      throw new Error(`Engine bundle failed to load: ${result}`);
    }
    engineLoaded = true;
  })();

  return engineLoadPromise;
}

export async function evalEx<TResult = unknown>(
  fn: string,
  args: Record<string, unknown>
): Promise<TResult> {
  await loadEngine();
  const uxp = getUxp();
  const payload = JSON.stringify({ fn, args });
  if (!uxp?.host?.evalScript) {
    // Dev fallback so the panel still works in a browser.
    if (fn === "getActiveSequenceName") {
      return { ok: true, name: "(dev mode)" } as unknown as TResult;
    }
    return { ok: false, error: "evalScript unavailable in dev mode" } as unknown as TResult;
  }
  const escaped = payload.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  const code = `AutoEditAI.dispatch('${escaped}')`;
  const raw = await Promise.resolve(uxp.host.evalScript(code));
  if (typeof raw !== "string" || raw.length === 0) {
    throw new Error(`evalScript returned empty result for ${fn}`);
  }
  try {
    return JSON.parse(raw) as TResult;
  } catch {
    throw new Error(`evalScript returned non-JSON for ${fn}: ${raw}`);
  }
}
