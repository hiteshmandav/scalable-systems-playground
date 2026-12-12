import { l10n } from "@/l10n";
import type { ReactNode } from "react";
import Link from "next/link";
import type { Experiment } from "@/data/experiments";

import paper from "@/components/ui/notebook-paper.module.css";
import styles from "./experiment-index.module.css";

interface ExperimentCardProps {
  experiment: Experiment;
  preview?: ReactNode;
}

export default function ExperimentCard({
  experiment,
  preview,
}: ExperimentCardProps) {
  return (
    <article className={experiment.featured ? styles.insert : styles.entry}>
      <div className="text-text-secondary flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
        <span className="tracking-wide">
          {experiment.number} / {experiment.category}
        </span>
        <span>{l10n.experiments.status[experiment.status]}</span>
      </div>

      <h2
        className={
          experiment.featured
            ? "mt-4 text-2xl font-bold sm:text-3xl"
            : "mt-3 text-xl font-bold"
        }
      >
        {experiment.title}
      </h2>

      {experiment.studyQuestion && (
        <p className="text-accent font-hand mt-3 max-w-[34ch] text-base leading-relaxed sm:text-lg">
          {experiment.studyQuestion}
        </p>
      )}

      <p className="text-text-secondary mt-3 text-sm leading-6">
        {experiment.description}
      </p>

      {preview}

      {experiment.featured && (
        <ul
          aria-label={l10n.experiments.conceptsLabel}
          className="text-text-secondary mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm"
        >
          {experiment.concepts.map((concept) => (
            <li key={concept}>{concept}</li>
          ))}
        </ul>
      )}

      {experiment.href && (
        <Link href={experiment.href} className={`${paper.link} mt-5`}>
          {l10n.experiments.openLink(experiment.title)}{" "}
          <span aria-hidden="true">↗</span>
        </Link>
      )}
    </article>
  );
}
