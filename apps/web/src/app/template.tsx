import { l10n } from "@/l10n";
import type { ReactNode } from "react";

import styles from "@/components/layout/notebook.module.css";

export default function NotebookPageTemplate({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main
      className={styles.page}
      tabIndex={0}
      aria-label={l10n.notebook.pageLabel}
    >
      <div className={styles.sheet}>{children}</div>
    </main>
  );
}
