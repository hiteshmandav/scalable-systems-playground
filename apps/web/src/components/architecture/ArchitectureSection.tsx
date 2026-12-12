import { l10n } from "@/l10n";
import SectionBookmark from "@/components/ui/SectionBookmark";
import paper from "@/components/ui/notebook-paper.module.css";
import SystemTopology from "./SystemTopology";

export default function ArchitectureSection() {
  return (
    <section aria-labelledby="architecture-heading" className={paper.section}>
      <div
        className={`${paper.panel} grid items-center gap-12 lg:grid-cols-[0.75fr_1.25fr]`}
      >
        <div>
          <SectionBookmark>
            {l10n.notebook.tabs.architecture.label}
          </SectionBookmark>
          <h1
            id="architecture-heading"
            className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {l10n.architecture.heading}
          </h1>
          <p className="text-text-secondary mt-4 max-w-md text-base leading-7">
            {l10n.architecture.description}
          </p>
        </div>
        <SystemTopology />
      </div>
    </section>
  );
}
