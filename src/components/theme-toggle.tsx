"use client";

import { useTheme } from "next-themes";
import { useEffect, useState, useCallback } from "react";

const GLITCH_CHARS = "!@#$%^&*()_+-=[]{}|;':\",./<>?`~";
const GLITCH_DURATION = 200;
const GLITCH_INTERVAL = 30;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getLabel = useCallback(
    (t?: string) => (t === "dark" ? "[DARK]" : "[LIGHT]"),
    []
  );

  useEffect(() => {
    if (mounted) setDisplayText(getLabel(theme));
  }, [mounted, theme, getLabel]);

  const handleClick = () => {
    if (isGlitching) return;
    setIsGlitching(true);

    const nextTheme = theme === "dark" ? "light" : "dark";
    const target = getLabel(nextTheme);
    const steps = Math.floor(GLITCH_DURATION / GLITCH_INTERVAL);
    let step = 0;

    const interval = setInterval(() => {
      step++;
      if (step >= steps) {
        clearInterval(interval);
        setTheme(nextTheme);
        setDisplayText(target);
        setIsGlitching(false);
        return;
      }
      setDisplayText(
        target
          .split("")
          .map((ch) =>
            Math.random() > 0.4
              ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
              : ch
          )
          .join("")
      );
    }, GLITCH_INTERVAL);
  };

  if (!mounted) return <span className="font-mono text-sm w-[7ch]" />;

  return (
    <button
      onClick={handleClick}
      className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer select-none"
      aria-label="Toggle theme"
    >
      {displayText}
    </button>
  );
}
