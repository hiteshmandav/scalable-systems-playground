import { l10n } from "@/l10n";
import SketchNotes from "@/components/experiments/count-min-sketch/SketchNotes";
import SketchSimulator from "@/components/experiments/count-min-sketch/SketchSimulator";
import paper from "@/components/ui/notebook-paper.module.css";
import type { Metadata } from "next";
import Link from "next/link";

const copy = l10n.experiments.countMinSketchPage;
const { title } = l10n.experiments.countMinSketch;

export const metadata: Metadata = {
  title,
  description: copy.introduction,
};

export default function CountMinSketchPage() {
  return (
    <article className={paper.section}>
      <div className={paper.panel}>
        <header>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h1>
            <Link href="/experiments" className={paper.link}>
              <span aria-hidden="true">←</span>
              {copy.backLink}
            </Link>
          </div>
          <p className="text-text-secondary mt-2 max-w-[64ch] leading-6">
            {copy.introduction}
          </p>
        </header>

        <nav
          aria-label={copy.contentsLabel}
          className="border-border mt-4 border-y py-2"
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <a href="#simulator" className={paper.link}>
                {copy.simulator.heading}
              </a>
            </li>
            <li>
              <a href="#guided-experiments" className={paper.link}>
                {copy.guides.heading}
              </a>
            </li>
            <li>
              <a href="#reading-the-grid" className={paper.link}>
                {copy.reading.navLabel}
              </a>
            </li>
            <li>
              <a href="#use-cases" className={paper.link}>
                {copy.applications.navLabel}
              </a>
            </li>
          </ul>
        </nav>

        <SketchSimulator />

        <SketchNotes />
      </div>
    </article>
  );
}
