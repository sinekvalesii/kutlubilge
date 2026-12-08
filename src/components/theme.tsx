"use client";

import { useEffect, useState } from "react";
import { IconMoon, IconSun } from "./icons";
import { cn } from "@/lib/utils";

export type ThemeChoice = "light" | "dark";


export function applyTheme(theme: ThemeChoice) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("kb-theme", theme);
  } catch {
    /* gizli sekmelerde depolama kapalı olabilir */
  }
  window.dispatchEvent(new CustomEvent("kb-theme", { detail: theme }));
}

export function useTheme(): [ThemeChoice, (t: ThemeChoice) => void] {
  const [theme, setTheme] = useState<ThemeChoice>("light");
  useEffect(() => {
    const read = () => setTheme((document.documentElement.getAttribute("data-theme") as ThemeChoice) ?? "light");
    read();
    const onChange = () => read();
    window.addEventListener("kb-theme", onChange);
    return () => window.removeEventListener("kb-theme", onChange);
  }, []);
  return [theme, applyTheme];
}

export function ThemeToggle({ className, withLabel }: { className?: string; withLabel?: boolean }) {
  const [theme, setTheme] = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className={cn("inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-ink", className)}
      aria-label={theme === "dark" ? "Aydınlık moda geç" : "Karanlık moda geç"}
      title={theme === "dark" ? "Aydınlık mod" : "Karanlık mod"}
    >
      {theme === "dark" ? <IconSun size={19} /> : <IconMoon size={19} />}
      {withLabel && <span className="text-sm">{theme === "dark" ? "Aydınlık mod" : "Karanlık mod"}</span>}
    </button>
  );
}
