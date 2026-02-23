"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AsciiBorderCard } from "@/components/ascii/ascii-border-card";
import { AsciiProgressBar } from "@/components/ascii/ascii-progress-bar";
import { DigitRoll } from "@/components/ascii/digit-roll";
import { TypewriterText } from "@/components/ascii/typewriter-text";
import {
  dailyCosts,
  todayCost,
  costDelta,
  monthlyCost,
  monthlyBudget,
  projectedMonthlyCost,
  heatmapData,
} from "@/lib/mock-data/costs";
import { modelUsage } from "@/lib/mock-data/models";
import { agents } from "@/lib/mock-data/agents";
import { cn } from "@/lib/utils";

const HEATMAP_CHARS = ["░", "░", "▒", "▓", "█"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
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

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<7 | 30>(7);

  const chartData = dailyCosts.slice(-timeRange).map((d) => ({
    date: d.date.slice(5),
    cost: d.cost,
  }));

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <AsciiBorderCard>
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
              Today&apos;s Spend
            </div>
            <DigitRoll value={todayCost} prefix="$" decimals={2} className="text-2xl font-bold font-mono" />
            <div className="font-mono text-xs text-muted-foreground">
              {costDelta.direction === "up" ? "▲" : "▼"} {costDelta.percent}% vs yesterday
            </div>
          </div>
        </AsciiBorderCard>

        <AsciiBorderCard>
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
              Monthly Spend
            </div>
            <AsciiProgressBar
              value={Math.round((monthlyCost / monthlyBudget) * 100)}
              width={16}
              prefix="$"
            />
            <div className="font-mono text-xs text-muted-foreground">
              ${monthlyCost.toFixed(2)} / ${monthlyBudget}
            </div>
          </div>
        </AsciiBorderCard>

        <AsciiBorderCard>
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
              Projected Monthly
            </div>
            <TypewriterText
              text={`> estimated: $${projectedMonthlyCost.toFixed(2)}`}
              speed={35}
              className="text-sm"
            />
          </div>
        </AsciiBorderCard>
      </div>

      {/* Cost over time chart */}
      <AsciiBorderCard>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
              Cost Over Time
            </div>
            <div className="flex gap-1 font-mono text-xs">
              {([7, 30] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={cn(
                    "px-2 py-0.5 transition-colors cursor-pointer",
                    timeRange === range
                      ? "text-foreground border border-border"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  [{range}d]
                </button>
              ))}
            </div>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border" />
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
                <Tooltip content={<ChartTooltip />} />
                <Line
                  type="monotone"
                  dataKey="cost"
                  stroke="currentColor"
                  className="text-foreground"
                  strokeWidth={1.5}
                  dot={{ r: 2, fill: "currentColor" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </AsciiBorderCard>

      {/* Breakdown tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Per-model cost */}
        <AsciiBorderCard>
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
              Cost by Model
            </div>
            <div className="font-mono text-xs space-y-1.5">
              <div className="flex text-muted-foreground/60">
                <span className="w-40">MODEL</span>
                <span className="w-24 text-right">TOKENS</span>
                <span className="w-20 text-right">COST</span>
                <span className="w-12 text-right">%</span>
              </div>
              <div className="text-muted-foreground/30">{"─".repeat(50)}</div>
              {modelUsage.map((m) => (
                <div key={m.model} className="flex items-center">
                  <span className="w-40 text-foreground">{m.model}</span>
                  <span className="w-24 text-right text-muted-foreground">
                    {(m.tokens / 1000).toFixed(0)}k
                  </span>
                  <span className="w-20 text-right text-muted-foreground">
                    ${m.cost.toFixed(2)}
                  </span>
                  <span className="w-12 text-right text-muted-foreground">
                    {m.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AsciiBorderCard>

        {/* Per-agent cost */}
        <AsciiBorderCard>
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
              Cost by Agent
            </div>
            <div className="font-mono text-xs space-y-1.5">
              <div className="flex text-muted-foreground/60">
                <span className="w-40">AGENT</span>
                <span className="w-24 text-right">TOKENS</span>
                <span className="w-20 text-right">COST</span>
                <span className="w-12 text-right">TASKS</span>
              </div>
              <div className="text-muted-foreground/30">{"─".repeat(50)}</div>
              {agents
                .sort((a, b) => b.totalCost - a.totalCost)
                .map((agent) => (
                  <div key={agent.id} className="flex items-center">
                    <span className="w-40 text-foreground">{agent.name}</span>
                    <span className="w-24 text-right text-muted-foreground">
                      {(agent.totalTokens / 1000).toFixed(0)}k
                    </span>
                    <span className="w-20 text-right text-muted-foreground">
                      ${agent.totalCost.toFixed(2)}
                    </span>
                    <span className="w-12 text-right text-muted-foreground">
                      {agent.tasksCompleted}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </AsciiBorderCard>
      </div>

      {/* Usage heatmap */}
      <AsciiBorderCard>
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
            Activity Heatmap
          </div>
          <div className="font-mono text-xs space-y-0.5">
            {/* Hour labels */}
            <div className="flex">
              <span className="w-10" />
              {Array.from({ length: 24 }, (_, h) => (
                <span
                  key={h}
                  className="w-4 text-center text-muted-foreground/40"
                >
                  {h % 6 === 0 ? h.toString().padStart(2, " ") : ""}
                </span>
              ))}
            </div>
            {/* Rows */}
            {DAYS.map((day, dayIndex) => (
              <div key={day} className="flex items-center">
                <span className="w-10 text-muted-foreground/60">{day}</span>
                {Array.from({ length: 24 }, (_, hour) => {
                  const entry = heatmapData.find(
                    (e) => e.day === dayIndex && e.hour === hour
                  );
                  const intensity = entry?.intensity || 0;
                  return (
                    <span
                      key={hour}
                      className={cn(
                        "w-4 text-center",
                        intensity === 0 && "text-muted-foreground/10",
                        intensity === 1 && "text-muted-foreground/30",
                        intensity === 2 && "text-muted-foreground/50",
                        intensity === 3 && "text-muted-foreground/70",
                        intensity === 4 && "text-foreground"
                      )}
                    >
                      {HEATMAP_CHARS[intensity]}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </AsciiBorderCard>
    </div>
  );
}
