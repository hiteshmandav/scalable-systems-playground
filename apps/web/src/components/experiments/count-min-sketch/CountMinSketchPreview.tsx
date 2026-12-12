import { l10n } from "@/l10n";
import styles from "./preview.module.css";

const sampleCounters = [
  2, 4, 3, 5, 2, 4, 1, 3, 3, 2, 5, 1, 4, 3, 2, 5, 4, 3, 2, 4, 5, 1, 3, 2, 1, 5,
  3, 2, 4, 2, 5, 3,
];

export default function CountMinSketchPreview() {
  return (
    <figure className={styles.preview}>
      <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
        <span className="font-bold">
          {l10n.experiments.countMinSketchPreview.heading}
        </span>
        <span className="text-text-secondary">
          {l10n.experiments.countMinSketchPreview.summary}
        </span>
      </figcaption>

      <div className="grid grid-cols-8 gap-1" aria-hidden="true">
        {sampleCounters.map((value, index) => (
          <span key={index} data-count={value} className={styles.counter}>
            {value}
          </span>
        ))}
      </div>
    </figure>
  );
}
