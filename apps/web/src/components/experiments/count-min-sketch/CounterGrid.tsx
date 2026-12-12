import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { l10n } from "@/l10n";
import type { RowHashMetadata } from "@/lib/count-min-sketch/CountMinSketch";
import { revealInNotebook } from "./notebookScroll";
import { getPlaybackStep, type PlaybackView } from "./playback";
import type { BucketAddress } from "./sketchReference";

import styles from "./counter-grid.module.css";

interface CounterGridProps {
  matrix: readonly (readonly number[])[];
  rowHashes: readonly RowHashMetadata[];
  query?: {
    estimate: number;
    rows: readonly { bucketIndex: number }[];
  } | null;
  playback?: PlaybackView | null;
  bucketSizes: readonly (readonly number[])[];
  selected: BucketAddress | null;
  onInspect: (address: BucketAddress) => void;
}

const copy = l10n.experiments.countMinSketchPage.matrix;

function bucketCell(
  area: HTMLDivElement,
  rowIndex: number,
  bucketIndex: number,
) {
  return area.querySelector<HTMLTableCellElement>(
    `[data-grid-row="${rowIndex}"] [data-bucket="${bucketIndex}"]`,
  );
}

function revealBucket(area: HTMLDivElement, cell: HTMLTableCellElement) {
  const label = cell.parentElement?.querySelector("th");
  if (!label) return;

  const bucket = cell.getBoundingClientRect();
  const left = label.getBoundingClientRect().right;
  const right = area.getBoundingClientRect().right;
  if (bucket.right > right) area.scrollLeft += bucket.right - right + 2;
  else if (bucket.left < left) area.scrollLeft += bucket.left - left - 2;
}

export default function CounterGrid({
  matrix,
  rowHashes,
  query,
  playback,
  bucketSizes,
  selected,
  onInspect,
}: CounterGridProps) {
  const columns = matrix[0] ?? [];
  const region = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState<BucketAddress>({
    rowIndex: 0,
    bucketIndex: 0,
  });
  const tabRow = Math.min(cursor.rowIndex, matrix.length - 1);
  const tabBucket = Math.min(cursor.bucketIndex, columns.length - 1);
  const trace = playback?.trace;
  const step = playback && getPlaybackStep(playback.trace, playback.cursor);
  const currentRow = step && "row" in step ? step.row : null;
  const focusBucket =
    step?.phase === "bucket" || step?.phase === "counter" ? currentRow : null;
  const focusRowIndex = focusBucket?.rowIndex;
  const focusBucketIndex = focusBucket?.bucketIndex;

  useEffect(() => {
    const area = region.current;
    if (!area || focusRowIndex === undefined || focusBucketIndex === undefined)
      return;

    const cell = bucketCell(area, focusRowIndex, focusBucketIndex);
    if (cell) revealBucket(area, cell);
  }, [focusRowIndex, focusBucketIndex]);

  function moveCursor(
    event: KeyboardEvent<HTMLButtonElement>,
    rowIndex: number,
    bucketIndex: number,
  ) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    switch (event.key) {
      case "ArrowLeft":
        bucketIndex = Math.max(0, bucketIndex - 1);
        break;
      case "ArrowRight":
        bucketIndex = Math.min(columns.length - 1, bucketIndex + 1);
        break;
      case "ArrowUp":
        rowIndex = Math.max(0, rowIndex - 1);
        break;
      case "ArrowDown":
        rowIndex = Math.min(matrix.length - 1, rowIndex + 1);
        break;
      case "Home":
        bucketIndex = 0;
        break;
      case "End":
        bucketIndex = columns.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const area = region.current;
    const cell = area && bucketCell(area, rowIndex, bucketIndex);
    if (!cell || !area) return;
    const button = cell.querySelector("button");
    button?.focus({ preventScroll: true });
    revealInNotebook(cell);
    revealBucket(area, cell);
  }

  return (
    <div
      ref={region}
      className={styles.scrollRegion}
      role="region"
      aria-label={copy.regionLabel}
      tabIndex={0}
    >
      <table className={styles.grid}>
        <caption>{copy.dimensions(matrix.length, columns.length)}</caption>
        <thead>
          <tr>
            <th scope="col">{copy.rowHeading}</th>
            {columns.map((_, columnIndex) => (
              <th key={columnIndex} scope="col">
                <span className="sr-only">{copy.bucketLabel(columnIndex)}</span>
                <span aria-hidden="true">{columnIndex}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map((row, rowIndex) => {
            const { algorithm, seed } = rowHashes[rowIndex];
            const reachedCounter = Boolean(
              currentRow &&
              (currentRow.rowIndex > rowIndex ||
                (currentRow.rowIndex === rowIndex &&
                  step?.phase === "counter")),
            );
            const activeRow = currentRow?.rowIndex === rowIndex;
            const target = trace?.rows[rowIndex]?.bucketIndex;
            return (
              <tr key={rowIndex} data-grid-row={rowIndex}>
                <th scope="row" data-active={activeRow || undefined}>
                  {copy.algorithms[algorithm]}
                  <span className={styles.seed}>{copy.seedLabel(seed)}</span>
                  {activeRow && (
                    <span className="sr-only"> {copy.activeHash}</span>
                  )}
                </th>
                {row.map((value, columnIndex) => {
                  const isMatch =
                    query?.rows[rowIndex]?.bucketIndex === columnIndex;
                  const state = isMatch
                    ? value === query.estimate
                      ? "minimum"
                      : "match"
                    : undefined;
                  const inserting =
                    trace?.operation === "insert" && !trace.blocked;
                  const pending =
                    columnIndex === target && inserting && reachedCounter;
                  const justCommitted =
                    columnIndex === target &&
                    inserting &&
                    step?.phase === "result";
                  const isPlaybackTarget =
                    columnIndex === target &&
                    (focusRowIndex === rowIndex || reachedCounter);
                  const marker = pending
                    ? "pending"
                    : justCommitted
                      ? "recent"
                      : isPlaybackTarget
                        ? "selected"
                        : undefined;
                  const markerLabel = pending
                    ? copy.previewIncrement
                    : justCommitted
                      ? copy.recentIncrement
                      : copy.selectedBucket;
                  const displayedCount = pending ? value + 1 : value;
                  const distinct = bucketSizes[rowIndex][columnIndex];
                  const shared = distinct > 1;
                  const isInspected =
                    selected?.rowIndex === rowIndex &&
                    selected.bucketIndex === columnIndex;
                  const address = { rowIndex, bucketIndex: columnIndex };
                  return (
                    <td
                      key={columnIndex}
                      data-bucket={columnIndex}
                      data-query={state}
                      data-playback={marker}
                      data-shared={shared || undefined}
                      data-occupied={value > 0 || undefined}
                    >
                      <button
                        className={styles.bucketButton}
                        type="button"
                        tabIndex={
                          tabRow === rowIndex && tabBucket === columnIndex
                            ? 0
                            : -1
                        }
                        aria-controls="bucket-inspector"
                        aria-pressed={isInspected}
                        onFocus={() => setCursor(address)}
                        onKeyDown={(event) =>
                          moveCursor(event, rowIndex, columnIndex)
                        }
                        onClick={() => {
                          setCursor(address);
                          onInspect(address);
                        }}
                      >
                        <span aria-hidden="true">{displayedCount}</span>
                        {shared && (
                          <span
                            className={styles.sharedMark}
                            aria-hidden="true"
                          >
                            ×
                          </span>
                        )}
                        <span className="sr-only">
                          {copy.inspectLabel(
                            rowIndex + 1,
                            columnIndex,
                            displayedCount,
                          )}
                          {shared && ` ${copy.sharedLabel(distinct)}`}
                          {marker && ` ${markerLabel}`}
                          {state &&
                            ` ${state === "minimum" ? copy.queryMinimum : copy.queryMatch}`}
                        </span>
                      </button>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
