"use client";

import { cn } from "@/lib/utils";
import { AsciiSparkline } from "@/components/ascii/ascii-sparkline";
import { agents } from "@/lib/mock-data/agents";

const statusConfig = {
  online: { label: "[ONLINE]", className: "text-foreground animate-pulse-green" },
  idle: { label: "[IDLE]", className: "text-muted-foreground" },
  error: { label: "[ERROR]", className: "text-foreground animate-pulse-red" },
};

// Generate some fake sparkline data per agent
const sparklines: Record<string, number[]> = {
  "agent-alpha": [4, 7, 5, 8, 6, 9, 7, 10, 8, 6],
  "code-reviewer": [3, 4, 5, 3, 6, 4, 5, 7, 4, 3],
  "docs-writer": [2, 1, 3, 2, 1, 0, 1, 2, 1, 0],
  "test-runner": [5, 6, 8, 7, 9, 6, 8, 7, 5, 8],
  "deploy-bot": [1, 2, 1, 3, 0, 0, 0, 0, 0, 0],
};

export function AgentRoster() {
  return (
    <div className="space-y-1">
      <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-3">
        Agent Roster
      </div>
      <div className="space-y-2">
        {agents.map((agent) => {
          const status = statusConfig[agent.status];
          return (
            <div
              key={agent.id}
              className="flex items-center justify-between font-mono text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-foreground truncate">{agent.name}</span>
                <span className={cn("shrink-0", status.className)}>
                  {status.label}
                </span>
              </div>
              <AsciiSparkline
                data={sparklines[agent.name] || [0]}
                className="shrink-0"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
