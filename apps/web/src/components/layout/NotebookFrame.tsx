import type { ReactNode } from "react";

import Footer from "./Footer";
import Header from "./Header";
import NotebookTabs from "./NotebookTabs";
import styles from "./notebook.module.css";

export default function NotebookFrame({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <Header />
      <div className={styles.body}>
        <div className={styles.binding} aria-hidden="true" />
        {children}
        <NotebookTabs />
      </div>
      <Footer />
    </div>
  );
}
