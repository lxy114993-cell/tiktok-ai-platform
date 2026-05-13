"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/store/themeStore";

function getIsDark(mode: string): boolean {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { mode, setMode } = useThemeStore();

  // Apply stored theme on mount
  useEffect(() => {
    const stored = localStorage.getItem("tiktok-ai-theme");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.state?.mode) {
          setMode(parsed.state.mode);
          return;
        }
      } catch {
        // ignore
      }
    }
    setMode("system");
  }, [setMode]);

  // Listen for system preference changes while in "system" mode
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (mode === "system") {
        const dark = mq.matches;
        document.documentElement.classList.toggle("dark", dark);
        useThemeStore.setState({ isDark: dark });
      }
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [mode]);

  return <>{children}</>;
}
