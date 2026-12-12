"use client";

import { l10n } from "@/l10n";
import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "./notebook.module.css";

const pages = [
  { href: "/", ...l10n.notebook.tabs.overview },
  { href: "/experiments", ...l10n.notebook.tabs.experiments },
  { href: "/architecture", ...l10n.notebook.tabs.architecture },
] as const;

export default function NotebookTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label={l10n.notebook.tabsLabel} className={styles.tabs}>
      {pages.map(({ href, label, compactLabel }) => {
        const isExactPage = pathname === href;
        const isActive =
          isExactPage || (href !== "/" && pathname.startsWith(`${href}/`));

        return (
          <Link
            key={href}
            href={href}
            scroll={false}
            aria-current={
              isExactPage ? "page" : isActive ? "location" : undefined
            }
            aria-label={label}
            className={styles.tab}
          >
            <span aria-hidden="true" className={styles.fullLabel}>
              {label}
            </span>
            <span aria-hidden="true" className={styles.compactLabel}>
              {compactLabel}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
