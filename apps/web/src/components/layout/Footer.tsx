import { l10n } from "@/l10n";
import Image from "next/image";
import styles from "./notebook.module.css";

const copy = l10n.notebook;
const email = "mailto:mandav.study@gmail.com";
const links = [
  {
    label: copy.linkedin,
    href: "https://www.linkedin.com/in/hitesh-mandav/",
    logo: "/brand/linkedin.png",
  },
  {
    label: copy.github,
    href: "https://github.com/hiteshmandav/scalable-systems-playground",
    logo: "/brand/github.svg",
    monochrome: true,
  },
  {
    label: copy.medium,
    href: "https://medium.com/@hitesh-mandav",
    logo: "/brand/medium.svg",
    monochrome: true,
  },
] as const;

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <nav aria-label={copy.footerLabel}>
        <ul className={styles.footerLinks}>
          {links.map((link) => (
            <li key={link.href}>
              <a className={styles.footerLink} href={link.href}>
                <Image
                  src={link.logo}
                  alt=""
                  width={18}
                  height={18}
                  className={styles.footerLogo}
                  data-monochrome={"monochrome" in link || undefined}
                />
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a className={styles.footerLink} href={email}>
              <svg
                className={styles.footerLogo}
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              {copy.email}
            </a>
          </li>
          <li>
            <a
              className={styles.hireLink}
              href={`${email}?subject=${encodeURIComponent(copy.hireSubject)}`}
            >
              {copy.hire}
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
