import { l10n } from "@/l10n";
import Link from "next/link";
import SectionBookmark from "@/components/ui/SectionBookmark";
import RequestSketch from "./RequestSketch";

import paper from "@/components/ui/notebook-paper.module.css";
import styles from "./overview.module.css";

export default function Hero() {
  const { bookmark, heading, description, experimentsLink, highlights } =
    l10n.overview;

  const entries = [
    {
      ...highlights.experiment,
      href: "/experiments/count-min-sketch",
      icon: "grid",
    },
    { ...highlights.architecture, href: "/architecture", icon: "flow" },
  ] as const;

  return (
    <div className={`${paper.section} ${styles.overview}`}>
      <section
        aria-labelledby="overview-heading"
        className={`${paper.panel} ${styles.opening}`}
      >
        <div className={styles.intro}>
          <SectionBookmark>{bookmark}</SectionBookmark>
          <h1 id="overview-heading" className={styles.title}>
            {heading.beforeEmphasis}
            <span className="text-accent">{heading.emphasis}</span>
            {heading.afterEmphasis}
          </h1>
          <p className={styles.description}>{description}</p>
          <Link href="/experiments" className={paper.link}>
            {experimentsLink} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <RequestSketch />
      </section>

      <section
        className={styles.highlights}
        aria-labelledby="overview-highlights"
      >
        <h2 id="overview-highlights" className="font-hand text-accent text-lg">
          {highlights.heading}
        </h2>
        <div className={styles.entries}>
          {entries.map(({ title, description, action, href, icon }) => (
            <article className={styles.entry} key={href}>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className={styles.entryIcon}
              >
                {icon === "grid" ? (
                  <path d="M3 5h18v14H3zm6 0v14m6-14v14M3 12h18" />
                ) : (
                  <path d="M3 9h6v6H3zm12-5h6v6h-6zm0 10h6v6h-6zM9 12h3m0-5v10m0-10h3m-3 10h3" />
                )}
              </svg>
              <div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className={styles.entryDescription}>{description}</p>
                <Link className={paper.link} href={href}>
                  {action} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
