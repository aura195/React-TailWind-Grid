"use client";

import { useTheme } from "next-themes";
import React from "react";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const current = resolvedTheme || theme;

  if (!mounted) return null;

  return (
    <button
      aria-label="Toggle Theme"
      className="btn-outline text-black dark:text-white"
      onClick={() => setTheme(current === "dark" ? "light" : "dark")}
    >
      {current === "dark" ? "🌙 Dark" : "🌞 Light"}
    </button>
  );
}


