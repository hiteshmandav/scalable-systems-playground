import {
  describeRows,
  hashRow,
  MAX_SKETCH_DEPTH,
  type RowHashMetadata,
} from "./hash";

export { MAX_SKETCH_DEPTH };
export type { RowHashMetadata };

// Cap allocation for the browser. The visualization can set a tighter limit.
export const MAX_SKETCH_WIDTH = 1024;

export const MAX_SKETCH_COUNTER = 0xffffffff;
const encoder = new TextEncoder();

export interface SketchDimensions {
  readonly width: number;
  readonly depth: number;
}

export interface RowHashResult extends RowHashMetadata {
  readonly rowIndex: number;
  readonly hash: number;
  readonly bucketIndex: number;
}

export class CountMinSketch {
  readonly width: number;
  readonly depth: number;
  readonly #counters: Uint32Array;
  #totalEvents = 0;

  constructor({ width, depth }: SketchDimensions) {
    if (!Number.isInteger(width) || width < 1 || width > MAX_SKETCH_WIDTH) {
      throw new RangeError(
        `Sketch width must be between 1 and ${MAX_SKETCH_WIDTH}.`,
      );
    }
    if (!Number.isInteger(depth) || depth < 1 || depth > MAX_SKETCH_DEPTH) {
      throw new RangeError(
        `Sketch depth must be between 1 and ${MAX_SKETCH_DEPTH}.`,
      );
    }

    this.width = width;
    this.depth = depth;
    this.#counters = new Uint32Array(width * depth);
  }

  get totalEvents(): number {
    return this.#totalEvents;
  }

  get counterBytes(): number {
    return this.#counters.byteLength;
  }

  get rowHashes(): readonly RowHashMetadata[] {
    return describeRows(this.depth);
  }

  // The simulator handles tokenization. The engine hashes one case-sensitive
  // token as UTF-8 and leaves punctuation and Unicode normalization untouched.
  getHashResults(word: string): readonly RowHashResult[] {
    if (typeof word !== "string" || word.length === 0 || /\s/u.test(word)) {
      throw new RangeError("Expected one nonempty word without whitespace.");
    }

    const bytes = encoder.encode(word);
    return Array.from({ length: this.depth }, (_, rowIndex) => {
      const result = hashRow(bytes, rowIndex);
      return { rowIndex, ...result, bucketIndex: result.hash % this.width };
    });
  }

  insert(word: string): void {
    const counterIndices = this.getHashResults(word).map((result) =>
      this.#counterIndex(result),
    );

    // Check every affected counter before writing any of them.
    for (const index of counterIndices) {
      if (this.#counters[index] === MAX_SKETCH_COUNTER) {
        throw new RangeError(
          "Inserting this word would overflow a sketch counter.",
        );
      }
    }

    for (const index of counterIndices) {
      this.#counters[index]++;
    }
    this.#totalEvents++;
  }

  estimate(word: string): number {
    let minimum = MAX_SKETCH_COUNTER;
    for (const result of this.getHashResults(word)) {
      minimum = Math.min(minimum, this.#counters[this.#counterIndex(result)]);
    }
    return minimum;
  }

  snapshot(): readonly (readonly number[])[] {
    const rows = Array.from({ length: this.depth }, (_, rowIndex) => {
      const start = rowIndex * this.width;
      return Object.freeze(
        Array.from(this.#counters.subarray(start, start + this.width)),
      );
    });
    return Object.freeze(rows);
  }

  reset(): void {
    this.#counters.fill(0);
    this.#totalEvents = 0;
  }

  #counterIndex({ rowIndex, bucketIndex }: RowHashResult): number {
    return rowIndex * this.width + bucketIndex;
  }
}
