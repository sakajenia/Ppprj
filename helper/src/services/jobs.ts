import type { Job, JobKind, JobStatus } from "@autoeditai/shared";
import { randomUUID } from "node:crypto";

class JobStore {
  private jobs = new Map<string, Job>();

  create(kind: JobKind, atSec: number, durSec: number): Job {
    const job: Job = {
      id: randomUUID(),
      kind,
      status: "queued",
      progress: 0,
      atSec,
      durSec,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    this.jobs.set(job.id, job);
    return job;
  }

  update(id: string, patch: Partial<Pick<Job, "status" | "progress" | "outputPath" | "error">>) {
    const j = this.jobs.get(id);
    if (!j) return;
    Object.assign(j, patch, { updatedAt: Date.now() });
  }

  get(id: string) { return this.jobs.get(id); }
  list() { return [...this.jobs.values()]; }
  setStatus(id: string, status: JobStatus) { this.update(id, { status }); }
}

export const jobStore = new JobStore();
