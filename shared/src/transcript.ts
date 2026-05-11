export interface TranscriptWord {
  text: string;
  startSec: number;
  endSec: number;
  confidence?: number;
}

export interface TranscriptSegment {
  speaker?: string;
  startSec: number;
  endSec: number;
  words: TranscriptWord[];
}

export interface Transcript {
  language: string;
  segments: TranscriptSegment[];
  sourceClipPath?: string;
}

export interface SilenceCut {
  inSec: number;
  outSec: number;
  reason: "gap" | "filler";
  word?: string;
}

export interface SilenceAnalysis {
  cuts: SilenceCut[];
  totalRemovedSec: number;
}
