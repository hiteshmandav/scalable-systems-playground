import Link from "next/link";

import ThemeToggle from "@/components/ui/ThemeToggle";

const navigationLinks = [
  {
    label: "01 / Explore",
    href: "/",
  },
  {
    label: "02 / Experiments",
    href: "/playground",
  },
  {
    label: "03 / Architecture",
    href: "/architecture",
  },
];

export default function Header() {
  return (
    <header className="border-border bg-background/95 sticky top-0 z-50 border-b backdrop-blur-sm">
      <div className="w-full px-5">
        {/* Editorial metadata */}
        <div className="border-border flex items-center justify-between border-b py-2">
          <span className="text-text-secondary font-mono text-[10px] tracking-wider">
            INDEPENDENT ENGINEERING JOURNAL
          </span>

          <span className="text-text-secondary font-mono text-[10px] tracking-wider">
            VOL. 01 — 2026
          </span>
        </div>

        {/* Main masthead */}
        <div className="flex min-h-20 items-center justify-between gap-4 py-3">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="The Systems Notebook home"
          >
            <div className="bg-foreground flex h-11 w-11 items-center justify-center rounded-sm">
              <span className="text-background font-serif text-3xl">S.</span>
            </div>

            <div>
              <h1 className="text-sm font-bold tracking-tight sm:text-lg">
                THE SYSTEMS NOTEBOOK
              </h1>

              <p className="text-text-secondary font-mono text-[9px] tracking-widest sm:text-[10px]">
                A LABORATORY FOR SYSTEM DESIGN
              </p>
            </div>
          </Link>

          {/* Handwritten annotation */}
          <div className="hidden text-right md:block">
            <p className="font-hand text-accent text-2xl">Think in systems.</p>

            <p className="text-text-secondary font-mono text-[9px] tracking-wider">
              BUILD · OBSERVE · UNDERSTAND
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="border-border flex items-center justify-between gap-4 border-t py-3">
          <nav
            aria-label="Main navigation"
            className="flex min-w-0 items-center gap-5 overflow-x-auto sm:gap-8"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-text-secondary hover:text-accent shrink-0 font-mono text-[10px] tracking-wider uppercase transition-colors sm:text-xs"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Theme and primary action */}
          <div className="flex shrink-0 items-center gap-3">
            <ThemeToggle />

            <Link
              href="/playground"
              className="bg-accent hover:bg-accent-hover px-3 py-2 text-xs font-semibold text-white transition-colors sm:px-5"
            >
              OPEN THE LAB ↗
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
