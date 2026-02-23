"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { dailyCosts } from "@/lib/mock-data/costs";

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="font-mono text-xs bg-card border border-border p-2">
      <div className="text-muted-foreground">┌─────────────┐</div>
      <div className="text-muted-foreground">│ <span className="text-foreground">{label}</span></div>
      <div className="text-muted-foreground">│ $<span className="text-foreground">{payload[0].value.toFixed(2)}</span></div>
      <div className="text-muted-foreground">└─────────────┘</div>
    </div>
  );
}

export function CostTrendChart() {
  const data = dailyCosts.slice(-7).map((d) => ({
    date: d.date.slice(5),
    cost: d.cost,
  }));

  return (
    <div className="space-y-1">
      <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-3">
        Cost Trend (7d)
      </div>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="currentColor"
              className="text-border"
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }}
              stroke="currentColor"
              className="text-muted-foreground"
            />
            <YAxis
              tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }}
              stroke="currentColor"
              className="text-muted-foreground"
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="cost"
              stroke="currentColor"
              className="text-foreground"
              strokeWidth={1.5}
              dot={{ r: 2, fill: "currentColor" }}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
