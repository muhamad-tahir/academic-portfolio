"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    const shouldUseDark =
      savedTheme === "dark" || (!savedTheme && prefersDark);

    setIsDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextThemeIsDark = !isDark;

    setIsDark(nextThemeIsDark);

    document.documentElement.classList.toggle(
      "dark",
      nextThemeIsDark
    );

    localStorage.setItem(
      "theme",
      nextThemeIsDark ? "dark" : "light"
    );
  };

  if (!mounted) {
    return (
      <div className="h-9 w-[110px] shrink-0 rounded-full border border-[var(--border)]" />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-9 shrink-0 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--toggle-background)] px-4 font-mono text-[10px] text-[var(--foreground)] shadow-sm transition-all hover:border-[var(--foreground)]"
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-orange-400" />
          Lights on
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-yellow-400" />
          Lights off
        </>
      )}
    </button>
  );
}