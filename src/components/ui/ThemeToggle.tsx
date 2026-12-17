"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("mla-theme", next);
    } catch {
      // ignore storage errors
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? theme === "dark"
            ? "Switch to normal light theme"
            : "Switch to dark theme"
          : "Toggle theme"
      }
      title={theme === "dark" ? "Normal Theme" : "Dark Theme"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-accent hover:bg-surface-alt"
    >
      {mounted && theme === "light" ? (
        <Moon className="h-4 w-4 text-accent" />
      ) : (
        <Sun className="h-4 w-4 text-[#98E8DE]" />
      )}
    </button>
  );
}
