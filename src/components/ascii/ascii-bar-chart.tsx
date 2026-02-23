"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface BarData {
  label: string;
  value: number;
}

interface AsciiBarChartProps {
  data: BarData[];
  className?: string;
  barWidth?: number;
  expandable?: boolean;
  renderExpanded?: (item: BarData) => React.ReactNode;
}

export function AsciiBarChart({
  data,
  className,
  barWidth = 20,
  expandable = false,
  renderExpanded,
}: AsciiBarChartProps) {
  const [animatedValues, setAnimatedValues] = useState<number[]>(
    data.map(() => 0)
  );
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const maxValue = Math.max(...data.map((d) => d.value), 1);
  const maxLabelLen = Math.max(...data.map((d) => d.label.length));

  useEffect(() => {
    const start = performance.now();
    const duration = 800;

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setAnimatedValues(data.map((d) => d.value * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [data]);

  return (
    <div className={cn("font-mono text-sm space-y-1", className)}>
      {data.map((item, i) => {
        const normalizedValue = (animatedValues[i] / maxValue) * barWidth;
        const filled = Math.round(normalizedValue);
        const empty = barWidth - filled;
        const isExpanded = expandedIndex === i;

        return (
          <div key={item.label}>
            <div
              className={cn(
                "flex items-center gap-2",
                expandable && "cursor-pointer hover:text-foreground"
              )}
              onClick={() =>
                expandable &&
                setExpandedIndex(isExpanded ? null : i)
              }
            >
              <span className="text-muted-foreground" style={{ width: `${maxLabelLen}ch` }}>
                {item.label.padEnd(maxLabelLen)}
              </span>
              <span>
                <span className="text-foreground">{"█".repeat(filled)}</span>
                <span className="text-muted-foreground/20">
                  {"░".repeat(empty)}
                </span>
              </span>
              <span className="text-muted-foreground w-[4ch] text-right">
                {Math.round(animatedValues[i])}%
              </span>
            </div>
            {isExpanded && renderExpanded && (
              <div className="ml-4 pl-4 border-l border-muted-foreground/20 py-1 text-xs text-muted-foreground">
                {renderExpanded(item)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
