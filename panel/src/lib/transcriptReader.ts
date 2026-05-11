import type { Transcript } from "@autoeditai/shared";

// Locates and parses Premiere's .prtranscript file for the active project/clip.
// Real implementation lands in Phase 2; this stub returns a friendly error so the panel can still render.
export async function readActiveTranscript(): Promise<Transcript> {
  throw new Error(
    "Transcript reader not implemented yet (Phase 2). Run Speech-to-Text in Premiere first, then we'll locate the .prtranscript."
  );
}
