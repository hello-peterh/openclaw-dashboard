"use client";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";

const GLITCH_CHARS = "!@#$%^&*()_+-=[]{}|;':\",./<>?`~░▒▓█";
const GLITCH_DURATION = 200;
const GLITCH_INTERVAL = 25;

interface GlitchTextProps {
  children: string;
  className?: string;
  as?: "span" | "button" | "div";
  onClick?: () => void;
}

export function GlitchText({
  children,
  className,
  as: Tag = "span",
  onClick,
}: GlitchTextProps) {
  const [displayText, setDisplayText] = useState(children);
  const [isGlitching, setIsGlitching] = useState(false);

  const handleHover = useCallback(() => {
    if (isGlitching) return;
    setIsGlitching(true);

    const steps = Math.floor(GLITCH_DURATION / GLITCH_INTERVAL);
    let step = 0;

    const interval = setInterval(() => {
      step++;
      if (step >= steps) {
        clearInterval(interval);
        setDisplayText(children);
        setIsGlitching(false);
        return;
      }
      setDisplayText(
        children
          .split("")
          .map((ch) =>
            ch === " "
              ? " "
              : Math.random() > 0.5
                ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
                : ch
          )
          .join("")
      );
    }, GLITCH_INTERVAL);
  }, [children, isGlitching]);

  return (
    <Tag
      onMouseEnter={handleHover}
      onClick={onClick}
      className={cn("font-mono cursor-pointer select-none", className)}
    >
      {displayText}
    </Tag>
  );
}
