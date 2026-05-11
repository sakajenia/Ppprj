import type { Transcript, SilenceAnalysis } from "./transcript.js";
import type { BRollPlanItem, MographPlanItem, Job } from "./jobs.js";

export interface AnalyzeSilenceRequest {
  transcript: Transcript;
  gapMs: number;
  fillers: string[];
}

export type AnalyzeSilenceResponse = SilenceAnalysis;

export interface PlanBRollRequest {
  transcript: Transcript;
  maxItems: number;
}

export interface PlanBRollResponse {
  items: BRollPlanItem[];
}

export interface SubmitBRollBatchRequest {
  items: BRollPlanItem[];
}

export interface SubmitBRollBatchResponse {
  jobIds: string[];
}

export interface PlanMographRequest {
  transcript: Transcript;
}

export interface PlanMographResponse {
  items: MographPlanItem[];
}

export interface RenderMographRequest {
  items: MographPlanItem[];
}

export interface RenderMographResponse {
  jobIds: string[];
}

export interface JobSnapshot {
  jobs: Job[];
}
