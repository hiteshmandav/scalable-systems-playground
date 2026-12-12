import { l10n } from "@/l10n";
import paper from "@/components/ui/notebook-paper.module.css";
import styles from "./notebook.module.css";

const links = [
  {
    label: l10n.notebook.github,
    href: "https://github.com/hiteshmandav/scalable-systems-playground",
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <nav aria-label={l10n.notebook.footerLabel}>
        {links.map(({ label, href }) => (
          <a key={href} href={href} className={paper.link}>
            {label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
    </footer>
  );
}
