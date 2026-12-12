import { l10n } from "@/l10n";
import { experiments } from "@/data/experiments";
import type { ComponentType } from "react";
import ExperimentCard from "./ExperimentCard";
import CountMinSketchPreview from "./count-min-sketch/CountMinSketchPreview";
import SectionBookmark from "@/components/ui/SectionBookmark";

import paper from "@/components/ui/notebook-paper.module.css";
import styles from "./experiment-index.module.css";

const previews: Partial<Record<string, ComponentType>> = {
  "count-min-sketch": CountMinSketchPreview,
};

export default function ExperimentIndex() {
  const featuredExperiments = experiments.filter(
    (experiment) => experiment.featured,
  );
  const otherExperiments = experiments.filter(
    (experiment) => !experiment.featured,
  );

  return (
    <section aria-labelledby="experiments-heading" className={paper.section}>
      <div className={paper.panel}>
        <SectionBookmark>{l10n.experiments.bookmark}</SectionBookmark>
        <h1
          id="experiments-heading"
          className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {l10n.experiments.heading}
        </h1>

        <div className={`${styles.index} mt-8`}>
          {featuredExperiments.length > 0 && (
            <div className="grid gap-6">
              {featuredExperiments.map((experiment) => {
                const Preview = previews[experiment.id];
                return (
                  <ExperimentCard
                    key={experiment.id}
                    experiment={experiment}
                    preview={Preview && <Preview />}
                  />
                );
              })}
            </div>
          )}
          {otherExperiments.length > 0 && (
            <ul className="border-border border-t">
              {otherExperiments.map((experiment) => (
                <li key={experiment.id}>
                  <ExperimentCard experiment={experiment} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
