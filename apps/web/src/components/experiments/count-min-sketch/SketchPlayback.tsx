import type { ReactNode } from "react";
import { l10n } from "@/l10n";
import {
  getPlaybackStep,
  playbackSpeeds,
  type PlaybackSpeed,
  type PlaybackView,
} from "./playback";
import styles from "./simulator.module.css";

const {
  simulator: { playback: copy },
  matrix,
} = l10n.experiments.countMinSketchPage;

interface PlaybackControlsProps {
  frame: PlaybackView;
  speed: PlaybackSpeed;
  onSpeed: (speed: PlaybackSpeed) => void;
  onToggle: () => void;
  onStep: () => void;
  onSkip: () => void;
}

export function PlaybackControls({
  frame,
  speed,
  onSpeed,
  onToggle,
  onStep,
  onSkip,
}: PlaybackControlsProps) {
  const complete = frame.status === "complete";
  return (
    <div
      className={styles.playbackControls}
      role="group"
      aria-label={copy.controls}
    >
      <button
        type="button"
        className={styles.secondary}
        aria-disabled={complete}
        onClick={onToggle}
      >
        {frame.status === "playing" ? copy.pause : copy.play}
      </button>
      <button
        type="button"
        className={styles.secondary}
        aria-disabled={complete}
        onClick={onStep}
      >
        {copy.step}
      </button>
      <button
        type="button"
        className={styles.secondary}
        aria-disabled={complete}
        onClick={onSkip}
      >
        {copy.skip}
      </button>
      <select
        className={styles.speed}
        aria-label={copy.speed}
        value={speed}
        onChange={(event) => {
          const next = playbackSpeeds.find(
            (item) => String(item) === event.target.value,
          );
          if (next) onSpeed(next);
        }}
      >
        {playbackSpeeds.map((value) => (
          <option key={value} value={value}>
            {copy.speedValue(value)}
          </option>
        ))}
      </select>
    </div>
  );
}

function FlowNode({ children }: { children: ReactNode }) {
  return (
    <>
      <span className={styles.flowArrow} aria-hidden="true">
        →
      </span>
      <span className={styles.flowNode}>{children}</span>
    </>
  );
}

export function HashFlow({ frame }: { frame: PlaybackView }) {
  const { trace, cursor, status, wordNumber, wordCount } = frame;
  const { operation, word, width, blocked } = trace;
  const step = getPlaybackStep(trace, cursor);
  let title = operation === "insert" ? copy.inserts(word) : copy.searches(word);

  let note: string;
  let route: ReactNode;
  switch (step.phase) {
    case "word":
      note = copy.word;
      break;
    case "result": {
      const counts = trace.rows.map(({ count }) => count);
      if (operation === "query") {
        title = copy.searchedWord(word);
        note = copy.queryResult(counts.join(", "), Math.min(...counts));
      } else {
        title = blocked ? copy.blockedWord(word) : copy.insertedWord(word);
        note = blocked ? copy.blocked : copy.completedInsert;
      }
      break;
    }
    default: {
      const { rowIndex, algorithm, seed, hash, bucketIndex, count } = step.row;
      note =
        step.phase === "hash"
          ? copy.hash(rowIndex + 1, hash)
          : step.phase === "bucket"
            ? copy.bucket(rowIndex + 1, bucketIndex)
            : operation === "query"
              ? copy.readNote
              : blocked
                ? copy.blocked
                : copy.incrementNote;
      route = (
        <>
          <FlowNode>{copy.route(matrix.algorithms[algorithm], seed)}</FlowNode>
          <FlowNode>
            {step.phase === "hash"
              ? hash
              : copy.modulo(hash, width, bucketIndex)}
          </FlowNode>
          {step.phase === "counter" && (operation === "query" || !blocked) && (
            <FlowNode>
              {operation === "query" ? copy.read(count) : copy.increment(count)}
            </FlowNode>
          )}
        </>
      );
    }
  }

  return (
    <figure className={styles.flow}>
      <div className={styles.flowPath} key={wordNumber + "-" + cursor}>
        <bdi className={styles.flowNode}>{title}</bdi>
        {route}
        {wordCount > 1 && (
          <span className={styles.batchProgress}>
            {copy.batchProgress(wordNumber, wordCount)}
          </span>
        )}
      </div>
      <p
        className={styles.flowNote}
        aria-live={status === "playing" ? "off" : "polite"}
      >
        {note}
      </p>
    </figure>
  );
}
