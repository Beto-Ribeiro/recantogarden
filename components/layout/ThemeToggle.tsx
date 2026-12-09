"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";

function subscribeTheme(callback: () => void) {
  window.addEventListener("rg-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("rg-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getThemeServerSnapshot(): "light" | "dark" {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("rg-theme", next);
    } catch {
      // Ignora erro de armazenamento restrito
    }
    window.dispatchEvent(new Event("rg-theme-change"));
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[var(--radius-chip)] border border-line bg-surface px-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-2 cursor-pointer"
    >
      <Icon name={isDark ? "sun" : "moon"} size={18} />
      <span className="hidden xl:inline text-xs">
        {isDark ? "Claro" : "Escuro"}
      </span>
    </button>
  );
}
