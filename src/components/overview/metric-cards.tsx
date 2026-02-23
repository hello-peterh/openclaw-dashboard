"use client";

import { AsciiBorderCard } from "@/components/ascii/ascii-border-card";
import { AsciiSparkline } from "@/components/ascii/ascii-sparkline";
import { AsciiProgressBar } from "@/components/ascii/ascii-progress-bar";
import { DigitRoll } from "@/components/ascii/digit-roll";
import { TypewriterText } from "@/components/ascii/typewriter-text";
import { agents } from "@/lib/mock-data/agents";
import { todayCost, yesterdayCost, costDelta } from "@/lib/mock-data/costs";

const activeCount = agents.filter((a) => a.status === "online").length;
const sparkData = [3, 5, 4, 7, 6, 8, 5, 9, 7, 6, 8, 10, 7, 5];
const totalTokens = agents.reduce((s, a) => s + a.totalTokens, 0);
const tokenBudget = 2000000;

export function MetricCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Active Agents */}
      <AsciiBorderCard>
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
            Active Agents
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-mono font-bold">{activeCount}</span>
            <span className="w-2 h-4 bg-foreground animate-blink inline-block" />
          </div>
          <AsciiSparkline data={sparkData} />
        </div>
      </AsciiBorderCard>

      {/* Total Cost Today */}
      <AsciiBorderCard>
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
            Cost Today
          </div>
          <div className="flex items-baseline gap-2">
            <DigitRoll value={todayCost} prefix="$" decimals={2} className="text-2xl font-bold" />
          </div>
          <div className="font-mono text-xs text-muted-foreground">
            {costDelta.direction === "up" ? "▲" : "▼"} {costDelta.percent}% vs yesterday
          </div>
        </div>
      </AsciiBorderCard>

      {/* Token Usage */}
      <AsciiBorderCard>
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
            Token Usage
          </div>
          <div className="font-mono text-lg font-bold">
            {(totalTokens / 1000).toFixed(0)}k
          </div>
          <AsciiProgressBar
            value={Math.round((totalTokens / tokenBudget) * 100)}
            width={16}
          />
        </div>
      </AsciiBorderCard>

      {/* System Health */}
      <AsciiBorderCard>
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
            System Health
          </div>
          <TypewriterText
            text="> all systems nominal"
            speed={40}
            className="text-sm"
          />
        </div>
      </AsciiBorderCard>
    </div>
  );
}
