import type { FastifyInstance } from "fastify";
import type { SubmitBRollBatchRequest, SubmitBRollBatchResponse, JobSnapshot } from "@autoeditai/shared";
import { jobStore } from "../services/jobs.js";
import { submitGeneration, pollStatus, downloadVideo } from "../services/higgsfieldClient.js";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const MAX_CONCURRENT = 2;
const POLL_MS = 5000;
const POLL_TIMEOUT_MS = 6 * 60 * 1000;

async function runJob(jobId: string, prompt: string, durationSec: 5 | 10) {
  const cacheDir = join(homedir(), "AutoEditAI", "cache", jobId);
  mkdirSync(cacheDir, { recursive: true });

  jobStore.update(jobId, { status: "in_progress", progress: 5 });

  const { requestId } = await submitGeneration({ prompt, durationSec });
  const started = Date.now();

  while (Date.now() - started < POLL_TIMEOUT_MS) {
    await new Promise((r) => setTimeout(r, POLL_MS));
    const status = await pollStatus(requestId);
    if (status.status === "completed" && status.videoUrl) {
      jobStore.update(jobId, { status: "downloading", progress: 90 });
      const outPath = join(cacheDir, "clip.mp4");
      await downloadVideo(status.videoUrl, outPath);
      jobStore.update(jobId, { status: "ready", progress: 100, outputPath: outPath });
      return;
    }
    if (status.status === "failed") {
      jobStore.update(jobId, { status: "failed", error: status.error ?? "Higgsfield reported failure" });
      return;
    }
    if (typeof status.progress === "number") {
      jobStore.update(jobId, { progress: Math.max(5, Math.min(89, status.progress)) });
    }
  }

  jobStore.update(jobId, { status: "failed", error: "poll timeout" });
}

let inFlight = 0;
const queue: (() => Promise<void>)[] = [];

function schedule(fn: () => Promise<void>) {
  queue.push(fn);
  drain();
}

function drain() {
  while (inFlight < MAX_CONCURRENT && queue.length > 0) {
    const fn = queue.shift()!;
    inFlight++;
    fn().catch(() => {}).finally(() => { inFlight--; drain(); });
  }
}

export async function higgsfieldRoute(app: FastifyInstance) {
  app.post<{ Body: SubmitBRollBatchRequest; Reply: SubmitBRollBatchResponse }>(
    "/higgsfield/batch",
    async (req) => {
      const ids: string[] = [];
      for (const item of req.body.items) {
        const dur = item.durSec >= 8 ? (10 as const) : (5 as const);
        const job = jobStore.create("broll", item.atSec, item.durSec);
        ids.push(job.id);
        schedule(() => runJob(job.id, item.prompt, dur));
      }
      return { jobIds: ids };
    }
  );

  app.get<{ Reply: JobSnapshot }>("/jobs", async () => ({ jobs: jobStore.list() }));
}
