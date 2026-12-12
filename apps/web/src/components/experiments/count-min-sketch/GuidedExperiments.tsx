import { useMemo, useState } from "react";
import { l10n } from "@/l10n";
import type { SketchDimensions } from "@/lib/count-min-sketch/CountMinSketch";
import { compareScenario, guidedScenarios } from "./guidedScenarios";
import styles from "./simulator.module.css";

const { guides: copy, simulator } = l10n.experiments.countMinSketchPage;

interface GuidedExperimentsProps {
  busy: boolean;
  onLoad: (
    dimensions: SketchDimensions,
    words: readonly string[],
    query: string,
    label: string,
  ) => void;
}

export default function GuidedExperiments({
  busy,
  onLoad,
}: GuidedExperimentsProps) {
  const [selected, setSelected] = useState<string>(guidedScenarios[0].id);
  const scenario =
    guidedScenarios.find(({ id }) => id === selected) ?? guidedScenarios[0];
  const content = copy.scenarios[scenario.id];
  const { actual, measurements } = useMemo(
    () => compareScenario(scenario),
    [scenario],
  );

  return (
    <section
      id="guided-experiments"
      aria-labelledby="guided-experiments-heading"
      className="border-border mt-10 scroll-mt-4 border-t pt-6"
      tabIndex={-1}
    >
      <h2 id="guided-experiments-heading" className="text-2xl font-bold">
        {copy.heading}
      </h2>
      <div className="mt-4">
        <label className={styles.label} htmlFor="guided-scenario">
          {copy.select}
        </label>
        <select
          className={`${styles.input} max-w-80`}
          id="guided-scenario"
          value={scenario.id}
          onChange={(event) => setSelected(event.target.value)}
        >
          {guidedScenarios.map(({ id }) => (
            <option key={id} value={id}>
              {copy.scenarios[id].title}
            </option>
          ))}
        </select>
      </div>
      <p className="text-text-secondary mt-4 max-w-[70ch] leading-6">
        {content.observation}
      </p>
      <p className="mt-3 text-sm">
        {copy.stream(scenario.words.length, scenario.query)} ·{" "}
        {copy.actual(actual)}
      </p>
      <div className={styles.runRegion}>
        <table className={styles.runTable}>
          <caption className="sr-only">{content.title}</caption>
          <thead>
            <tr>
              <th scope="col">{copy.configuration}</th>
              <th scope="col">{copy.estimate}</th>
              <th scope="col">{copy.error}</th>
              <th scope="col">{copy.storage}</th>
            </tr>
          </thead>
          <tbody>
            {measurements.map(({ dimensions, estimate, error, bytes }) => {
              const label = `${dimensions.depth} × ${dimensions.width}`;
              return (
                <tr key={label}>
                  <th scope="row">
                    <button
                      className={styles.runButton}
                      type="button"
                      aria-label={copy.loadConfiguration(label)}
                      disabled={busy}
                      onClick={() =>
                        onLoad(
                          dimensions,
                          scenario.words,
                          scenario.query,
                          copy.loaded(content.title, label),
                        )
                      }
                    >
                      {label} <span aria-hidden="true">↗</span>
                    </button>
                  </th>
                  <td>{estimate}</td>
                  <td>{error}</td>
                  <td>{simulator.metrics.bytes(bytes)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-text-secondary mt-3 text-sm">
        {busy ? copy.busy : copy.replace}
      </p>
    </section>
  );
}
