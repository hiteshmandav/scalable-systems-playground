"use client";

import { useEffect, useRef, useState } from "react";
import { l10n } from "@/l10n";
import type { SketchDimensions } from "@/lib/count-min-sketch/CountMinSketch";
import BucketInspector from "./BucketInspector";
import CounterGrid from "./CounterGrid";
import GuidedExperiments from "./GuidedExperiments";
import { revealInNotebook } from "./notebookScroll";
import SketchControls from "./SketchControls";
import { HashFlow, PlaybackControls } from "./SketchPlayback";
import { SketchMetrics } from "./SketchReadouts";
import { useSketchSimulator } from "./useSketchSimulator";
import type { BucketAddress } from "./sketchReference";
import styles from "./simulator.module.css";

const copy = l10n.experiments.countMinSketchPage;

export default function SketchSimulator() {
  const simulator = useSketchSimulator();
  const { matrix, rowHashes, recent, query, bucketSizes, inspection } =
    simulator.view;
  const { playback } = simulator;
  const grid = useRef<HTMLElement>(null);
  const inspector = useRef<HTMLDivElement>(null);
  const revealInspection = useRef(false);
  const revealedRun = useRef(0);
  const [loaded, setLoaded] = useState<{
    serial: number;
    label: string;
  } | null>(null);
  const showQuery =
    !playback ||
    (playback.trace.operation === "query" && playback.status === "complete");

  useEffect(() => {
    const area = grid.current;
    if (!loaded || !area || loaded.serial === revealedRun.current) return;
    revealedRun.current = loaded.serial;
    area.focus({ preventScroll: true });
    revealInNotebook(area, "start");
  }, [loaded]);

  useEffect(() => {
    if (!inspection || !revealInspection.current) return;
    revealInspection.current = false;
    if (inspector.current) revealInNotebook(inspector.current);
  }, [inspection]);

  function inspect(address: BucketAddress) {
    revealInspection.current = true;
    simulator.inspectBucket(address);
  }

  function closeInspection() {
    const button = grid.current?.querySelector<HTMLButtonElement>(
      'button[aria-pressed="true"]',
    );
    if (button) {
      button.focus({ preventScroll: true });
      revealInNotebook(button);
    }
    simulator.inspectBucket(null);
  }

  function loadScenario(
    dimensions: SketchDimensions,
    words: readonly string[],
    word: string,
    label: string,
  ) {
    if (simulator.loadScenario(dimensions, words, word)) {
      setLoaded((previous) => ({ serial: (previous?.serial ?? 0) + 1, label }));
    }
  }

  return (
    <section
      id="simulator"
      aria-labelledby="simulator-heading"
      className="mt-5 min-w-0 scroll-mt-4"
      tabIndex={-1}
    >
      <h2 id="simulator-heading" className="sr-only">
        {copy.simulator.heading}
      </h2>
      <SketchControls
        key={loaded?.serial ?? 0}
        {...simulator}
        playbackControls={
          playback && (
            <>
              <PlaybackControls
                frame={playback}
                speed={simulator.speed}
                onSpeed={simulator.setSpeed}
                onToggle={simulator.togglePlayback}
                onStep={simulator.step}
                onSkip={simulator.skip}
              />
              <HashFlow frame={playback} />
            </>
          )
        }
      >
        <section
          ref={grid}
          id="sketch-grid"
          aria-labelledby="sketch-grid-heading"
          className="scroll-mt-4"
          tabIndex={-1}
        >
          <h3 id="sketch-grid-heading" className="mb-2 text-lg font-bold">
            {copy.matrix.heading}
          </h3>
          <CounterGrid
            matrix={matrix}
            rowHashes={rowHashes}
            query={showQuery ? query : null}
            playback={playback}
            bucketSizes={bucketSizes}
            selected={inspection}
            onInspect={inspect}
          />
          <p className="text-text-secondary mt-2 text-sm">
            {copy.matrix.inspectionHint}
          </p>
          {showQuery && query && (
            <p className="text-text-secondary mt-2 text-sm">
              {copy.matrix.queryLegend}
            </p>
          )}
          <div id="bucket-inspector" ref={inspector}>
            {inspection && (
              <BucketInspector
                inspection={inspection}
                onClose={closeInspection}
                onPage={(page) => simulator.inspectBucket(inspection, page)}
              />
            )}
          </div>
          <p
            className="text-text-secondary mt-2 text-sm empty:mt-0"
            role="status"
          >
            {loaded?.label}
          </p>
        </section>
      </SketchControls>

      <section aria-labelledby="sketch-stream-recent" className="my-6">
        <h3 id="sketch-stream-recent" className="text-lg font-bold">
          {copy.simulator.stream.recent}
        </h3>
        {recent.length > 0 ? (
          <ol className={styles.stream}>
            {recent.map((word, index) => (
              <li key={index}>{word}</li>
            ))}
          </ol>
        ) : (
          <p className="text-text-secondary mt-2 text-sm">
            {copy.simulator.stream.empty}
          </p>
        )}
      </section>

      <SketchMetrics view={simulator.view} />
      <GuidedExperiments
        busy={Boolean(playback && playback.status !== "complete")}
        onLoad={loadScenario}
      />
    </section>
  );
}
