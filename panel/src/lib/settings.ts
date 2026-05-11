// Phase 0 in-memory placeholder. Phase 2 will replace this with UXP secureStorage.
interface Settings {
  higgsfieldApiKey?: string;
  anthropicApiKey?: string;
  silenceGapMs: number;
  fillers: string[];
}

const defaults: Settings = {
  silenceGapMs: 300,
  fillers: ["um", "uh", "you know", "like"],
};

let current: Settings = { ...defaults };

export function getSettings(): Settings {
  return current;
}

export function updateSettings(patch: Partial<Settings>) {
  current = { ...current, ...patch };
}
