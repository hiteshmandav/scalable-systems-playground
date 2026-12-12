import {
  CountMinSketch,
  type SketchDimensions,
} from "@/lib/count-min-sketch/CountMinSketch";
import { defaultSketchDimensions, sampleWords } from "./configuration";

interface GuidedScenario {
  readonly id: string;
  readonly words: readonly string[];
  readonly query: string;
  readonly dimensions: readonly SketchDimensions[];
}

export const guidedScenarios = [
  {
    id: "exact",
    words: ["cache", "cache", "cache"],
    query: "cache",
    dimensions: [defaultSketchDimensions],
  },
  {
    id: "collision",
    words: sampleWords,
    query: "ghost",
    dimensions: [{ depth: 1, width: 1 }],
  },
  {
    id: "width",
    words: sampleWords,
    query: "cache",
    dimensions: [
      { depth: 1, width: 2 },
      { depth: 1, width: 8 },
      { depth: 1, width: 16 },
    ],
  },
  {
    id: "depth",
    words: sampleWords,
    query: "cache",
    dimensions: [
      { depth: 1, width: 8 },
      { depth: 2, width: 8 },
      { depth: 4, width: 8 },
    ],
  },
  {
    id: "memory",
    words: sampleWords,
    query: "worker",
    dimensions: [
      { depth: 1, width: 8 },
      { depth: 2, width: 4 },
      { depth: 4, width: 2 },
      { depth: 4, width: 8 },
    ],
  },
] as const satisfies readonly GuidedScenario[];

export function compareScenario(scenario: GuidedScenario) {
  const actual = scenario.words.filter(
    (word) => word === scenario.query,
  ).length;
  const measurements = scenario.dimensions.map((dimensions) => {
    const sketch = new CountMinSketch(dimensions);
    for (const word of scenario.words) sketch.insert(word);
    const estimate = sketch.estimate(scenario.query);
    return {
      dimensions,
      estimate,
      error: estimate - actual,
      bytes: sketch.counterBytes,
    };
  });
  return { actual, measurements };
}
