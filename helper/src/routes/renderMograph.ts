import type { FastifyInstance } from "fastify";
import type { RenderMographRequest, RenderMographResponse } from "@autoeditai/shared";
import { spawn } from "node:child_process";
import { join, resolve } from "node:path";
import { mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { jobStore } from "../services/jobs.js";

const REMOTION_PKG = resolve(process.cwd(), "../remotion");

function compIdFor(kind: string): string {
  if (kind === "lower-third") return "LowerThird";
  if (kind === "callout") return "Callout";
  return "AnimatedText";
}

async function renderOne(jobId: string, kind: string, propsJson: string, outFile: string) {
  jobStore.update(jobId, { status: "in_progress", progress: 10 });
  return new Promise<void>((resolveP, reject) => {
    const args = [
      "remotion", "render",
      "src/Root.tsx",
      compIdFor(kind),
      outFile,
      `--props=${propsJson}`,
      "--codec=prores",
      "--prores-profile=4444",
    ];
    const child = spawn("npx", args, { cwd: REMOTION_PKG, stdio: ["ignore", "pipe", "pipe"] });
    child.stdout.on("data", () => jobStore.update(jobId, { progress: Math.min(89, (jobStore.get(jobId)?.progress ?? 10) + 1) }));
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolveP();
      else reject(new Error(`remotion render exited ${code}`));
    });
  });
}

export async function renderMographRoute(app: FastifyInstance) {
  app.post<{ Body: RenderMographRequest; Reply: RenderMographResponse }>(
    "/renderMograph",
    async (req) => {
      const ids: string[] = [];
      for (const item of req.body.items) {
        const job = jobStore.create("mograph", item.inSec, item.durSec);
        ids.push(job.id);
        const cacheDir = join(homedir(), "AutoEditAI", "cache", job.id);
        mkdirSync(cacheDir, { recursive: true });
        const outFile = join(cacheDir, "overlay.mov");
        renderOne(job.id, item.kind, JSON.stringify(item.props), outFile)
          .then(() => jobStore.update(job.id, { status: "ready", progress: 100, outputPath: outFile }))
          .catch((e: Error) => jobStore.update(job.id, { status: "failed", error: e.message }));
      }
      return { jobIds: ids };
    }
  );
}
