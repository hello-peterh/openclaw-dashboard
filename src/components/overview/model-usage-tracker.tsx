"use client";

import { AsciiBarChart } from "@/components/ascii/ascii-bar-chart";
import { modelUsage } from "@/lib/mock-data/models";

export function ModelUsageTracker() {
  const data = modelUsage.map((m) => ({
    label: m.model,
    value: m.percentage,
  }));

  return (
    <div className="space-y-1">
      <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-3">
        Model Usage
      </div>
      <AsciiBarChart
        data={data}
        expandable
        renderExpanded={(item) => {
          const model = modelUsage.find((m) => m.model === item.label);
          if (!model) return null;
          return (
            <div className="space-y-0.5">
              <div>tokens: {(model.tokens / 1000).toFixed(0)}k</div>
              <div>cost: ${model.cost.toFixed(2)}</div>
              <div>sessions: {model.sessions}</div>
            </div>
          );
        }}
      />
    </div>
  );
}
