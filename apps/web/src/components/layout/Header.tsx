import { l10n } from "@/l10n";
import Image from "next/image";
import Link from "next/link";

import ThemeToggle from "@/components/ui/ThemeToggle";

import styles from "./notebook.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className="px-3 sm:px-5">
        {/* Editorial metadata */}
        <div className="border-border flex items-center justify-between gap-3 border-b py-2">
          <span className="text-text-secondary font-sans text-[11px] tracking-wider">
            {l10n.notebook.journal}
          </span>

          <span className="text-text-secondary font-sans text-[11px] tracking-wider whitespace-nowrap">
            {l10n.notebook.volume}
          </span>
        </div>

        {/* Main masthead */}
        <div className="flex min-h-16 items-center justify-between gap-3 py-2 sm:min-h-20 sm:gap-4 sm:py-3">
          {/* Brand */}
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 sm:gap-3"
            aria-label={l10n.site.homeLabel}
          >
            <Image
              src="/notebook-mark.svg"
              alt=""
              width={44}
              height={44}
              className="size-9 shrink-0 sm:size-11"
            />

            <div>
              <p className="text-sm font-bold tracking-tight uppercase sm:text-lg">
                {l10n.site.name}
              </p>

              <p className="text-text-secondary font-sans text-[10px] tracking-widest sm:text-[11px]">
                {l10n.notebook.subtitle}
              </p>
            </div>
          </Link>

          <div className="ml-auto hidden text-right md:block">
            <p className="font-hand text-accent text-2xl">
              {l10n.notebook.motto}
            </p>

            <p className="text-text-secondary font-sans text-[10px] tracking-wider">
              {l10n.notebook.method}
            </p>
          </div>
          <div className="shrink-0">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
