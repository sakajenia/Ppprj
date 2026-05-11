const HELPER_BASE = "http://127.0.0.1:7777";

let sessionToken: string | null = null;

export function setSessionToken(token: string) {
  sessionToken = token;
}

export async function helperFetch<TResp>(
  path: string,
  init?: RequestInit
): Promise<TResp> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init?.headers as Record<string, string> | undefined),
  };
  if (sessionToken) headers["Authorization"] = `Bearer ${sessionToken}`;
  const res = await fetch(`${HELPER_BASE}${path}`, { ...init, headers });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Helper ${path} failed (${res.status}): ${body}`);
  }
  return (await res.json()) as TResp;
}

export async function helperHealth(): Promise<boolean> {
  try {
    const r = await fetch(`${HELPER_BASE}/health`);
    return r.ok;
  } catch {
    return false;
  }
}
