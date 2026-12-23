import { useState } from "react";
import "./theme-dark.css";

const KEY = "theme";

function initialTheme() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // storage blocked: fall back to the system setting
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Runs on import, before React renders, so there's no light flash
document.documentElement.dataset.theme = initialTheme();

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const dark = theme === "dark";

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // the choice just won't be remembered
    }
  }

  return (
    <button type="button" onClick={toggle} className="theme-toggle" aria-pressed={dark} aria-label="Night mode" title="Night mode">
      <span aria-hidden="true">{dark ? "☀️" : "🌙"}</span>
    </button>
  );
}