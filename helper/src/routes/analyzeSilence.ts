import type { FastifyInstance } from "fastify";
import type {
  AnalyzeSilenceRequest,
  AnalyzeSilenceResponse,
  SilenceCut,
} from "@autoeditai/shared";

export async function analyzeSilenceRoute(app: FastifyInstance) {
  app.post<{ Body: AnalyzeSilenceRequest; Reply: AnalyzeSilenceResponse }>(
    "/analyzeSilence",
    async (req) => {
      const { transcript, gapMs, fillers } = req.body;
      const fillerSet = new Set(fillers.map((f) => f.toLowerCase().trim()).filter(Boolean));
      const cuts: SilenceCut[] = [];
      const gapSec = gapMs / 1000;

      const allWords = transcript.segments.flatMap((s) => s.words);
      allWords.sort((a, b) => a.startSec - b.startSec);

      // Filler-word cuts
      for (const w of allWords) {
        const norm = w.text.toLowerCase().replace(/[^\w']/g, "");
        if (fillerSet.has(norm)) {
          cuts.push({ inSec: w.startSec, outSec: w.endSec, reason: "filler", word: w.text });
        }
      }

      // Gap cuts
      for (let i = 0; i < allWords.length - 1; i++) {
        const a = allWords[i]!;
        const b = allWords[i + 1]!;
        const gap = b.startSec - a.endSec;
        if (gap >= gapSec) {
          cuts.push({ inSec: a.endSec, outSec: b.startSec, reason: "gap" });
        }
      }

      cuts.sort((x, y) => x.inSec - y.inSec);
      const merged: SilenceCut[] = [];
      for (const c of cuts) {
        const last = merged[merged.length - 1];
        if (last && c.inSec <= last.outSec + 0.01) {
          last.outSec = Math.max(last.outSec, c.outSec);
        } else {
          merged.push({ ...c });
        }
      }

      const totalRemovedSec = merged.reduce((sum, c) => sum + (c.outSec - c.inSec), 0);
      return { cuts: merged, totalRemovedSec };
    }
  );
}
