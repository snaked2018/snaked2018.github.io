"use client";
import { Sun, Moon } from "./icons";

// Both icons are rendered; CSS (globals.css) hides the one that doesn't apply,
// so server and client markup always match.
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("rr-theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark mode"
      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-rr-line bg-rr-card text-rr-ink transition-colors hover:border-rr-line-strong"
    >
      <span className="rr-when-dark"><Sun /></span>
      <span className="rr-when-light"><Moon /></span>
    </button>
  );
}
