import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { l10n } from "@/l10n";
import { sampleWords, simulatorLimits } from "./configuration";
import { SketchQueryResult } from "./SketchReadouts";
import type { useSketchSimulator } from "./useSketchSimulator";
import styles from "./simulator.module.css";

const { simulator: copy } = l10n.experiments.countMinSketchPage;
type WordForm = "single" | "bulk" | "query";
type FormSubmitEvent = FormEvent<HTMLFormElement>;
type Errors = Partial<Record<WordForm | "dimensions", string>>;

function validateWords(input: string, mode: WordForm) {
  if (input.length > simulatorLimits.inputLength) {
    return { error: copy.errors.inputLength };
  }

  const text = input.trim();
  const words = text ? text.split(/\s+/u) : [];
  if (!words.length) {
    return {
      error: mode === "bulk" ? copy.errors.bulkEmpty : copy.errors.singleEmpty,
    };
  }
  if (mode !== "bulk" && words.length > 1) {
    return { error: copy.errors.singleMultiple };
  }
  if (words.length > simulatorLimits.batchWords) {
    return { error: copy.errors.batchSize(simulatorLimits.batchWords) };
  }
  if (words.some((word) => [...word].length > simulatorLimits.wordLength)) {
    return { error: copy.errors.wordLength(simulatorLimits.wordLength) };
  }
  return { words };
}

export default function SketchControls({
  view,
  reset,
  insert,
  animate,
  playback,
  playbackControls,
  children,
}: ReturnType<typeof useSketchSimulator> & {
  children: ReactNode;
  playbackControls: ReactNode;
}) {
  const [depth, setDepth] = useState(String(view.depth));
  const [width, setWidth] = useState(String(view.width));
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState("");
  const quickInsert = useRef<HTMLDivElement>(null);
  const busy = Boolean(playback && playback.status !== "complete");

  function applyDimensions(event: FormSubmitEvent) {
    event.preventDefault();
    if (busy) return;
    const rows = Number(depth);
    const columns = Number(width);
    if (
      !Number.isInteger(rows) ||
      rows < 1 ||
      rows > simulatorLimits.depth ||
      !Number.isInteger(columns) ||
      columns < 1 ||
      columns > simulatorLimits.width
    ) {
      setErrors((previous) => ({
        ...previous,
        dimensions: copy.configuration.invalid(
          simulatorLimits.depth,
          simulatorLimits.width,
        ),
      }));
      setNotice("");
      return;
    }

    setErrors((previous) => ({ ...previous, dimensions: undefined }));
    setDepth(String(rows));
    setWidth(String(columns));
    if (rows === view.depth && columns === view.width) {
      setNotice(copy.configuration.unchanged);
      return;
    }
    reset({ depth: rows, width: columns });
    setNotice(copy.configuration.applied(rows, columns));
  }

  function clearSketch() {
    reset({ depth: view.depth, width: view.width });
    setDepth(String(view.depth));
    setWidth(String(view.width));
    setErrors({});
    setNotice(copy.configuration.resetComplete);
  }

  function insertWords(words: readonly string[]) {
    const inserted = insert(words);
    if (inserted === null) return false;
    const complete = inserted === words.length;
    setNotice(
      complete
        ? copy.stream.inserted(inserted)
        : copy.stream.overflow(inserted),
    );
    return complete;
  }

  function submitWords(event: FormSubmitEvent, mode: WordForm) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const value = new FormData(form).get("words");
    const { words, error } = validateWords(
      typeof value === "string" ? value : "",
      mode,
    );
    setErrors((previous) => ({ ...previous, [mode]: error }));
    setNotice("");
    if (!words) return;

    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (mode !== "bulk" || submitter?.getAttribute("value") === "animate") {
      const started = animate(mode === "query" ? "query" : "insert", words);
      if (!started) return;
      if (mode !== "query") form.reset();

      const controls = quickInsert.current;
      const sheet = controls?.closest("main");
      if (
        mode === "single" &&
        window.matchMedia("(max-width: 32rem)").matches
      ) {
        controls?.focus({ preventScroll: true });
      }
      if (
        mode !== "single" &&
        controls &&
        sheet &&
        controls.getBoundingClientRect().top < sheet.getBoundingClientRect().top
      ) {
        controls.focus({ preventScroll: true });
        controls.scrollIntoView({ block: "start" });
      }
    } else if (insertWords(words)) {
      form.reset();
    }
  }

  return (
    <div className={styles.workbench}>
      <div
        className={styles.quickInsert}
        ref={quickInsert}
        tabIndex={-1}
        data-active={busy || undefined}
      >
        <form
          className={styles.singleForm}
          noValidate
          onSubmit={(event) => submitWords(event, "single")}
        >
          <label className={styles.label} htmlFor="sketch-word">
            {copy.stream.single}
          </label>
          <div className={styles.entry}>
            <input
              className={styles.input}
              id="sketch-word"
              name="words"
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={Boolean(errors.single)}
              aria-describedby="sketch-word-error"
            />
            <button className={styles.button} type="submit" disabled={busy}>
              {copy.stream.insert}
            </button>
          </div>
          <p className={styles.error} id="sketch-word-error" role="alert">
            {errors.single}
          </p>
        </form>
        <div className={styles.quickActions} hidden={busy}>
          <button
            className={`${styles.secondary} mt-2`}
            type="button"
            disabled={busy}
            onClick={() => insertWords(sampleWords)}
          >
            {copy.stream.sample}
          </button>
          <p className={styles.notice} role="status">
            {notice}
          </p>
        </div>
        {playbackControls}
      </div>

      <div className={styles.gridArea}>{children}</div>

      <div className={styles.tools}>
        <details className={styles.disclosure}>
          <summary>{copy.stream.bulkHeading}</summary>
          <form noValidate onSubmit={(event) => submitWords(event, "bulk")}>
            <p
              className="text-text-secondary mb-3 text-sm leading-5"
              id="sketch-word-rules"
            >
              {copy.stream.rules(simulatorLimits.batchWords)}
            </p>
            <label className={styles.label} htmlFor="sketch-batch">
              {copy.stream.bulk}
            </label>
            <textarea
              className={styles.input}
              id="sketch-batch"
              name="words"
              rows={3}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={Boolean(errors.bulk)}
              aria-describedby="sketch-word-rules sketch-batch-error"
            />
            <p className={styles.error} id="sketch-batch-error" role="alert">
              {errors.bulk}
            </p>
            <div className={styles.dimensionActions}>
              <button className={styles.button} type="submit" disabled={busy}>
                {copy.stream.insertBulk}
              </button>
              <button
                className={styles.secondary}
                type="submit"
                value="animate"
                disabled={busy}
              >
                {copy.stream.animateBulk}
              </button>
            </div>
          </form>
        </details>

        <details className={styles.disclosure}>
          <summary>{copy.query.heading}</summary>
          <form noValidate onSubmit={(event) => submitWords(event, "query")}>
            <label className={styles.label} htmlFor="sketch-query">
              {copy.query.word}
            </label>
            <div className={styles.entry}>
              <input
                className={styles.input}
                id="sketch-query"
                name="words"
                type="text"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={Boolean(errors.query)}
                aria-describedby="sketch-query-error"
              />
              <button className={styles.button} type="submit" disabled={busy}>
                {copy.query.estimate}
              </button>
            </div>
            <p className={styles.error} id="sketch-query-error" role="alert">
              {errors.query}
            </p>
          </form>
          <div className="mt-4" aria-live="polite" aria-atomic="true">
            {busy && playback?.trace.operation === "query" ? (
              <p className="text-text-secondary">
                {copy.playback.pendingQuery}
              </p>
            ) : (
              <SketchQueryResult query={view.query} />
            )}
          </div>
          <p className="text-text-secondary mt-3 text-sm leading-6">
            {copy.query.collisionNote}
          </p>
        </details>

        <details className={styles.disclosure}>
          <summary>{copy.configuration.heading}</summary>
          <form noValidate onSubmit={applyDimensions}>
            <div className={styles.dimensions}>
              <label className={styles.label}>
                {copy.configuration.depth}
                <input
                  className={styles.input}
                  type="number"
                  min={1}
                  max={simulatorLimits.depth}
                  value={depth}
                  onChange={(event) => setDepth(event.target.value)}
                  aria-invalid={Boolean(errors.dimensions)}
                  aria-describedby="sketch-reset-note sketch-dimension-error"
                />
              </label>
              <label className={styles.label}>
                {copy.configuration.width}
                <input
                  className={styles.input}
                  type="number"
                  min={1}
                  max={simulatorLimits.width}
                  value={width}
                  onChange={(event) => setWidth(event.target.value)}
                  aria-invalid={Boolean(errors.dimensions)}
                  aria-describedby="sketch-reset-note sketch-dimension-error"
                />
              </label>
            </div>
            <div className={styles.dimensionActions}>
              <button className={styles.button} type="submit" disabled={busy}>
                {copy.configuration.apply}
              </button>
              <button
                className={styles.secondary}
                type="button"
                onClick={clearSketch}
              >
                {copy.configuration.reset}
              </button>
            </div>
            <p
              className="text-text-secondary mt-3 text-sm"
              id="sketch-reset-note"
            >
              {copy.configuration.resetNote}
            </p>
            <p
              id="sketch-dimension-error"
              role="alert"
              className={styles.error}
            >
              {errors.dimensions}
            </p>
          </form>
        </details>
      </div>
    </div>
  );
}
