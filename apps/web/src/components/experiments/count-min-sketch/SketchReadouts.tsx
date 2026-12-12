import { l10n } from "@/l10n";
import type { SketchView } from "./useSketchSimulator";
import styles from "./simulator.module.css";

const { simulator: copy } = l10n.experiments.countMinSketchPage;
const occupancyFormat = new Intl.NumberFormat(l10n.locale, {
  style: "percent",
  maximumFractionDigits: 1,
});

export function SketchMetrics({ view }: { view: SketchView }) {
  const counterCount = view.depth * view.width;
  const metrics = [
    [copy.metrics.total, view.total],
    [copy.metrics.unique, view.unique],
    [copy.metrics.dimensions, `${view.depth} × ${view.width}`],
    [copy.metrics.counters, counterCount],
    [copy.metrics.memory, copy.metrics.bytes(view.counterBytes)],
    [copy.metrics.occupied, view.occupied],
    [
      copy.metrics.occupancy,
      occupancyFormat.format(view.occupied / counterCount),
    ],
  ] as const;

  return (
    <section aria-labelledby="sketch-metrics-heading" className={styles.panel}>
      <h3 id="sketch-metrics-heading" className="text-lg font-bold">
        {copy.metrics.heading}
      </h3>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map(([label, value]) => (
          <div className={styles.measure} key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-text-secondary mt-4 max-w-[72ch] text-sm leading-6">
        {copy.metrics.note}
      </p>
    </section>
  );
}

export function SketchQueryResult({ query }: { query: SketchView["query"] }) {
  if (!query) {
    return <p className="text-text-secondary">{copy.query.empty}</p>;
  }

  return (
    <>
      <h4 className="font-bold break-all">{copy.query.result(query.word)}</h4>
      <dl className="mt-3 grid grid-cols-3 gap-2">
        <div className={styles.measure}>
          <dt>{copy.query.estimated}</dt>
          <dd>{query.estimate}</dd>
        </div>
        <div className={styles.measure}>
          <dt>{copy.query.actual}</dt>
          <dd>{query.actual}</dd>
        </div>
        <div className={styles.measure}>
          <dt>{copy.query.error}</dt>
          <dd>{query.error}</dd>
        </div>
      </dl>
      <p className="text-accent mt-3 font-bold">
        {query.error === 0 ? copy.query.exact : copy.query.overestimated}
      </p>
      <ul className="text-text-secondary mt-2 grid gap-1 text-sm">
        {query.rows.map(({ rowIndex, bucketIndex, count }) => (
          <li key={rowIndex}>
            {copy.query.rowReading(rowIndex + 1, bucketIndex, count)}
            {count === query.estimate && (
              <strong className="text-foreground ms-2">
                {copy.query.minimum}
              </strong>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-2 font-bold">
        {copy.query.minimumLabel(
          query.rows.map((row) => row.count).join(", "),
          query.estimate,
        )}
      </p>
    </>
  );
}
