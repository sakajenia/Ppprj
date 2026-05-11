export type JobKind = "broll" | "mograph";

export type JobStatus =
  | "queued"
  | "in_progress"
  | "downloading"
  | "ready"
  | "failed";

export interface BRollPlanItem {
  id: string;
  atSec: number;
  durSec: number;
  prompt: string;
  style?: string;
}

export interface MographPlanItem {
  id: string;
  kind: "lower-third" | "callout" | "animated-text";
  inSec: number;
  durSec: number;
  props: Record<string, unknown>;
}

export interface Job {
  id: string;
  kind: JobKind;
  status: JobStatus;
  progress: number;
  outputPath?: string;
  error?: string;
  atSec: number;
  durSec: number;
  createdAt: number;
  updatedAt: number;
}
