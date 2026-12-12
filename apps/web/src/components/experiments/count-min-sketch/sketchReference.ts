import type {
  CountMinSketch,
  SketchDimensions,
} from "@/lib/count-min-sketch/CountMinSketch";

export interface BucketAddress {
  readonly rowIndex: number;
  readonly bucketIndex: number;
}

export interface BucketSelection extends BucketAddress {
  readonly page: number;
}

export const contributorsPerPage = 8;

// The teaching reference remembers words and bucket membership alongside the
// sketch. Its storage grows with the number of distinct words and hash rows.
export class SketchReference {
  readonly #frequencies = new Map<string, number>();
  readonly #members: Set<string>[][];

  constructor({ width, depth }: SketchDimensions) {
    this.#members = Array.from({ length: depth }, () =>
      Array.from({ length: width }, () => new Set<string>()),
    );
  }

  get size(): number {
    return this.#frequencies.size;
  }

  frequency(word: string): number {
    return this.#frequencies.get(word) ?? 0;
  }

  record(word: string, sketch: CountMinSketch): void {
    const previous = this.frequency(word);
    if (previous === 0) {
      for (const { rowIndex, bucketIndex } of sketch.getHashResults(word)) {
        this.#members[rowIndex][bucketIndex].add(word);
      }
    }
    this.#frequencies.set(word, previous + 1);
  }

  bucketSizes(): readonly (readonly number[])[] {
    return this.#members.map((row) => row.map((words) => words.size));
  }

  inspect({ rowIndex, bucketIndex, page }: BucketSelection) {
    const words = this.#members[rowIndex][bucketIndex];
    const pageCount = Math.max(1, Math.ceil(words.size / contributorsPerPage));
    const currentPage = Math.max(0, Math.min(page, pageCount - 1));
    const offset = currentPage * contributorsPerPage;
    const contributors = [];

    let index = 0;
    for (const word of words) {
      if (index++ < offset) continue;
      contributors.push({ word, count: this.frequency(word) });
      if (contributors.length === contributorsPerPage) break;
    }

    return {
      rowIndex,
      bucketIndex,
      page: currentPage,
      pageCount,
      contributors,
      distinct: words.size,
    };
  }
}
