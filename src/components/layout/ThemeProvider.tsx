"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/store/uiStore";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isDark = useThemeStore((s) => s.isDark);
  const setDark = useThemeStore((s) => s.setDark);

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const stored = localStorage.getItem("brew-story-theme");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (typeof parsed.state?.isDark === "boolean") {
          setDark(parsed.state.isDark);
          return;
        }
      } catch {
        // ignore
      }
    }
    setDark(prefersDark);
  }, [setDark]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return <>{children}</>;
}
