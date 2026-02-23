"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { recentActivity } from "@/lib/mock-data/activity";

export function ActivityFeed() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount >= recentActivity.length) return;
    const timer = setTimeout(
      () => setVisibleCount((c) => c + 1),
      150
    );
    return () => clearTimeout(timer);
  }, [visibleCount]);

  return (
    <div className="space-y-1">
      <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-3">
        Live Activity
      </div>
      <div className="space-y-0.5 max-h-[280px] overflow-y-auto">
        {recentActivity.slice(0, visibleCount).map((entry, i) => (
          <div
            key={`${entry.timestamp}-${i}`}
            className={cn(
              "font-mono text-xs leading-relaxed transition-opacity duration-300",
              i === visibleCount - 1 ? "opacity-100" : "opacity-100"
            )}
          >
            <span className="text-muted-foreground">[{entry.timestamp}]</span>{" "}
            <span className="text-foreground">{entry.agentName}</span>{" "}
            <span className="text-muted-foreground">{">"}</span>{" "}
            <span className={cn(
              "text-muted-foreground",
              entry.action.startsWith("ERROR") && "text-foreground font-bold"
            )}>
              {entry.action}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
