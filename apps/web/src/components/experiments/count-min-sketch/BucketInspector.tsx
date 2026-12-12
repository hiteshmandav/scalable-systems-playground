import { l10n } from "@/l10n";
import type { SketchView } from "./useSketchSimulator";
import styles from "./simulator.module.css";

const copy = l10n.experiments.countMinSketchPage.inspector;

interface BucketInspectorProps {
  inspection: NonNullable<SketchView["inspection"]>;
  onPage: (page: number) => void;
  onClose: () => void;
}

export default function BucketInspector({
  inspection,
  onPage,
  onClose,
}: BucketInspectorProps) {
  const {
    rowIndex,
    bucketIndex,
    count,
    distinct,
    contributors,
    page,
    pageCount,
  } = inspection;

  return (
    <section
      className={styles.inspector}
      aria-labelledby="bucket-inspection-heading"
    >
      <div className="flex items-start justify-between gap-2">
        <div aria-live="polite" aria-atomic="true">
          <h4 id="bucket-inspection-heading" className="font-bold">
            {copy.heading(rowIndex + 1, bucketIndex)}
          </h4>
          <p className="text-text-secondary text-sm">
            {copy.committed(count)} · {copy.contributors(distinct)}
          </p>
        </div>
        <button
          className={styles.compactButton}
          type="button"
          aria-label={copy.close}
          onClick={onClose}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>

      {contributors.length > 0 ? (
        <ul className={styles.contributors}>
          {contributors.map(({ word, count }) => (
            <li key={word}>
              <bdi>{word}</bdi>
              <strong>{copy.wordCount(count)}</strong>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm">{copy.empty}</p>
      )}

      {pageCount > 1 && (
        <div className="mt-3 flex items-center gap-2 text-sm">
          <button
            className={styles.compactButton}
            type="button"
            aria-label={copy.previous}
            aria-disabled={page === 0}
            onClick={() => {
              if (page > 0) onPage(page - 1);
            }}
          >
            <span aria-hidden="true">←</span>
          </button>
          <span aria-live="polite">{copy.page(page + 1, pageCount)}</span>
          <button
            className={styles.compactButton}
            type="button"
            aria-label={copy.next}
            aria-disabled={page + 1 === pageCount}
            onClick={() => {
              if (page + 1 < pageCount) onPage(page + 1);
            }}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
      <p className="text-text-secondary mt-3 text-sm leading-5">{copy.note}</p>
    </section>
  );
}
