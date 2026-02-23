"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface AsciiProgressBarProps {
  value: number;
  width?: number;
  className?: string;
  showPercent?: boolean;
  prefix?: string;
}

export function AsciiProgressBar({
  value,
  width = 20,
  className,
  showPercent = true,
  prefix,
}: AsciiProgressBarProps) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 600;

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValue(value * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [value]);

  const filled = Math.round((animatedValue / 100) * width);
  const empty = width - filled;

  return (
    <span className={cn("font-mono text-sm whitespace-nowrap", className)}>
      {prefix && <span className="text-muted-foreground">{prefix}</span>}
      [
      <span className="text-foreground">{"█".repeat(filled)}</span>
      <span className="text-muted-foreground/30">{"░".repeat(empty)}</span>]
      {showPercent && (
        <span className="text-muted-foreground ml-1">
          {Math.round(animatedValue)}%
        </span>
      )}
    </span>
  );
}
