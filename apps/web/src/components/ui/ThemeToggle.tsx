"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
      className="border-border text-foreground hover:bg-surface flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
    >
      <span aria-hidden="true" className="text-lg">
        {isDark ? "☼" : "◐"}
      </span>
    </button>
  );
}
