import {
  MAX_SKETCH_DEPTH,
  type SketchDimensions,
} from "@/lib/count-min-sketch/CountMinSketch";

export const defaultSketchDimensions = {
  width: 8,
  depth: 4,
} satisfies SketchDimensions;

export const simulatorLimits = {
  depth: MAX_SKETCH_DEPTH,
  width: 16,
  batchWords: 250,
  wordLength: 64,
  inputLength: 16_384,
  recentWords: 12,
} as const;

export const sampleWords = [
  "cache",
  "queue",
  "cache",
  "stream",
  "cache",
  "router",
  "queue",
  "worker",
  "cache",
  "stream",
  "replica",
  "queue",
  "cache",
  "worker",
  "router",
  "cache",
] as const;
