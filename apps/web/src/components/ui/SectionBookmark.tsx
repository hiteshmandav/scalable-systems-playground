import type { ReactNode } from "react";

import styles from "./notebook-paper.module.css";

export default function SectionBookmark({ children }: { children: ReactNode }) {
  return <span className={styles.bookmark}>{children}</span>;
}
