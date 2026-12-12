"use client";

import { l10n } from "@/l10n";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const isDark = mounted && resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const label = mounted
    ? l10n.notebook.theme[nextTheme]
    : l10n.notebook.theme.toggle;

  return (
    <button
      type="button"
      disabled={!mounted}
      onClick={() => setTheme(nextTheme)}
      aria-label={label}
      title={label}
      className="border-border text-foreground hover:bg-surface flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
    >
      <span aria-hidden="true" className="text-lg">
        {isDark ? "☼" : "◐"}
      </span>
    </button>
  );
}
