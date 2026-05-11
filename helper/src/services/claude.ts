import Anthropic from "@anthropic-ai/sdk";

let client: Anthropic | null = null;

export function getClaude(): Anthropic {
  if (client) return client;
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY not set");
  client = new Anthropic({ apiKey });
  return client;
}

export const MODEL = "claude-opus-4-7";

// Cached system prompt used across plan-broll and plan-mograph calls.
export const PLANNER_SYSTEM_PROMPT = `You are AutoEditAI's planner for talking-head video editing.
You receive a transcript with per-word timecodes and return a JSON plan that another tool will execute.
Be concrete, terse, and never invent timecodes that aren't in the transcript.`;

export function cachedSystem(text: string) {
  return [
    {
      type: "text" as const,
      text,
      cache_control: { type: "ephemeral" as const },
    },
  ];
}
