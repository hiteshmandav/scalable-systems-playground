import {
  MAX_SKETCH_COUNTER,
  type CountMinSketch,
  type RowHashResult,
} from "@/lib/count-min-sketch/CountMinSketch";

export type Operation = "insert" | "query";

interface TraceRow extends RowHashResult {
  readonly count: number;
}

export interface WordTrace {
  readonly operation: Operation;
  readonly word: string;
  readonly width: number;
  readonly rows: readonly TraceRow[];
  readonly blocked: boolean;
}

export function traceWord(
  sketch: CountMinSketch,
  operation: Operation,
  word: string,
): WordTrace {
  const matrix = sketch.snapshot();
  const rows = sketch.getHashResults(word).map((result) => ({
    ...result,
    count: matrix[result.rowIndex][result.bucketIndex],
  }));

  return {
    operation,
    word,
    width: sketch.width,
    rows,
    blocked:
      operation === "insert" &&
      rows.some(({ count }) => count === MAX_SKETCH_COUNTER),
  };
}

const rowPhases = ["hash", "bucket", "counter"] as const;

export function resultCursor(trace: WordTrace): number {
  return 1 + trace.rows.length * rowPhases.length;
}

export function getPlaybackStep(trace: WordTrace, cursor: number) {
  if (cursor === 0) return { phase: "word" } as const;
  if (cursor >= resultCursor(trace)) return { phase: "result" } as const;

  const index = cursor - 1;
  return {
    phase: rowPhases[index % rowPhases.length],
    row: trace.rows[Math.floor(index / rowPhases.length)],
  };
}

export interface PlaybackView {
  readonly trace: WordTrace;
  readonly cursor: number;
  readonly wordNumber: number;
  readonly wordCount: number;
  readonly status: "playing" | "paused" | "complete";
}

export const playbackSpeeds = [0.5, 1, 2, 4] as const;
export type PlaybackSpeed = (typeof playbackSpeeds)[number];

export function stepDelay(frame: PlaybackView, speed: PlaybackSpeed): number {
  const phase = getPlaybackStep(frame.trace, frame.cursor).phase;
  return (phase === "result" ? 700 : 380) / speed;
}
