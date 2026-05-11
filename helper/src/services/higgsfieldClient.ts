import { request } from "undici";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";

const BASE = process.env.HIGGSFIELD_BASE ?? "https://cloud.higgsfield.ai";

function authHeaders(): Record<string, string> {
  const key = process.env.HIGGSFIELD_API_KEY;
  if (!key) throw new Error("HIGGSFIELD_API_KEY not set");
  return { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
}

export interface SubmitOptions {
  prompt: string;
  durationSec: 5 | 10;
  aspectRatio?: "16:9" | "9:16" | "1:1" | "4:3";
  resolution?: "480p" | "720p" | "1080p";
  model?: string;
}

export async function submitGeneration(opts: SubmitOptions): Promise<{ requestId: string }> {
  const { statusCode, body } = await request(`${BASE}/v1/generations/video`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      prompt: opts.prompt,
      duration: opts.durationSec,
      aspect_ratio: opts.aspectRatio ?? "16:9",
      resolution: opts.resolution ?? "720p",
      model: opts.model ?? "turbo",
    }),
  });
  const json = (await body.json()) as { request_id?: string; id?: string };
  if (statusCode >= 400) throw new Error(`Higgsfield submit failed (${statusCode}): ${JSON.stringify(json)}`);
  const id = json.request_id ?? json.id;
  if (!id) throw new Error("Higgsfield: no request id in response");
  return { requestId: id };
}

export interface PollResult {
  status: "queued" | "in_progress" | "completed" | "failed";
  videoUrl?: string;
  error?: string;
  progress?: number;
}

export async function pollStatus(requestId: string): Promise<PollResult> {
  const { statusCode, body } = await request(`${BASE}/v1/generations/${requestId}/status`, {
    method: "GET",
    headers: authHeaders(),
  });
  const json = (await body.json()) as Record<string, unknown>;
  if (statusCode >= 400) throw new Error(`Higgsfield poll failed (${statusCode}): ${JSON.stringify(json)}`);
  return json as unknown as PollResult;
}

export async function downloadVideo(url: string, destPath: string): Promise<void> {
  const { statusCode, body } = await request(url);
  if (statusCode >= 400) throw new Error(`Download failed (${statusCode}): ${url}`);
  await pipeline(body as unknown as Readable, createWriteStream(destPath));
}
