import { l10n } from "@/l10n";
import Link from "next/link";
import SectionBookmark from "@/components/ui/SectionBookmark";

import paper from "@/components/ui/notebook-paper.module.css";
import styles from "./overview.module.css";

export default function Hero() {
  const { bookmark, heading, description, experimentsLink } = l10n.overview;

  return (
    <section aria-labelledby="overview-heading" className={paper.section}>
      <div className={`${paper.panel} ${styles.opening}`}>
        <SectionBookmark>{bookmark}</SectionBookmark>
        <h1
          id="overview-heading"
          className="mt-6 max-w-3xl text-4xl leading-[1.06] font-bold tracking-tight sm:text-6xl"
        >
          {heading.beforeEmphasis}
          <span className="text-accent">{heading.emphasis}</span>
          {heading.afterEmphasis}
        </h1>
        <p className="text-text-secondary mt-5 max-w-xl text-base leading-7 sm:text-lg">
          {description}
        </p>
        <Link href="/experiments" className={`${paper.link} mt-7`}>
          {experimentsLink} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
