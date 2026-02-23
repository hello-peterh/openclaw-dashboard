"use client";

import { cn } from "@/lib/utils";

const BLOCKS = ["▁", "▂", "▃", "▄", "▅", "▆", "▇", "█"];

interface AsciiSparklineProps {
  data: number[];
  className?: string;
}

export function AsciiSparkline({ data, className }: AsciiSparklineProps) {
  if (data.length === 0) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const chars = data.map((v) => {
    const normalized = (v - min) / range;
    const index = Math.round(normalized * (BLOCKS.length - 1));
    return BLOCKS[index];
  });

  return (
    <span
      className={cn(
        "font-mono text-sm text-muted-foreground tracking-tight",
        className
      )}
    >
      {chars.join("")}
    </span>
  );
}
