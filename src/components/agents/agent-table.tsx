"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Agent } from "@/lib/types";
import { GlitchText } from "@/components/ascii/glitch-text";

const statusConfig = {
  online: { label: "[ONLINE]", className: "text-foreground animate-pulse-green" },
  idle: { label: "[IDLE]", className: "text-muted-foreground" },
  error: { label: "[ERROR]", className: "text-foreground animate-pulse-red" },
};

interface AgentTableProps {
  agents: Agent[];
  searchQuery: string;
}

export function AgentTable({ agents, searchQuery }: AgentTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = agents.filter((a) =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="font-mono text-sm">
      {/* Header */}
      <div className="text-muted-foreground/50 text-xs">
        ┌{"─".repeat(16)}┬{"─".repeat(10)}┬{"─".repeat(17)}┬{"─".repeat(8)}┬{"─".repeat(9)}┐
      </div>
      <div className="flex text-xs text-muted-foreground uppercase tracking-wider py-1">
        <span className="text-muted-foreground/50">│</span>
        <span className="w-40 px-2">Agent</span>
        <span className="text-muted-foreground/50">│</span>
        <span className="w-28 px-2">Status</span>
        <span className="text-muted-foreground/50">│</span>
        <span className="w-44 px-2">Model</span>
        <span className="text-muted-foreground/50">│</span>
        <span className="w-20 px-2">Tasks</span>
        <span className="text-muted-foreground/50">│</span>
        <span className="w-24 px-2">Cost</span>
        <span className="text-muted-foreground/50">│</span>
      </div>
      <div className="text-muted-foreground/50 text-xs">
        ├{"─".repeat(16)}┼{"─".repeat(10)}┼{"─".repeat(17)}┼{"─".repeat(8)}┼{"─".repeat(9)}┤
      </div>

      {/* Rows */}
      {filtered.map((agent) => {
        const status = statusConfig[agent.status];
        const isExpanded = expandedId === agent.id;

        return (
          <div key={agent.id}>
            <div
              className="flex text-xs py-1.5 cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => setExpandedId(isExpanded ? null : agent.id)}
            >
              <span className="text-muted-foreground/50">│</span>
              <span className="w-40 px-2 text-foreground truncate">{agent.name}</span>
              <span className="text-muted-foreground/50">│</span>
              <span className={cn("w-28 px-2", status.className)}>{status.label}</span>
              <span className="text-muted-foreground/50">│</span>
              <span className="w-44 px-2 text-muted-foreground">{agent.model}</span>
              <span className="text-muted-foreground/50">│</span>
              <span className="w-20 px-2 text-muted-foreground">{agent.tasksCompleted}</span>
              <span className="text-muted-foreground/50">│</span>
              <span className="w-24 px-2 text-muted-foreground">${agent.totalCost.toFixed(2)}</span>
              <span className="text-muted-foreground/50">│</span>
            </div>

            {/* Expanded detail panel */}
            {isExpanded && (
              <div className="border-l-2 border-muted-foreground/20 ml-4 pl-4 py-3 space-y-3">
                {/* Config */}
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Config</div>
                  <div className="text-xs text-muted-foreground">
                    <div>model: {agent.model}</div>
                    <div className="truncate">prompt: {agent.systemPrompt.slice(0, 80)}...</div>
                    <div>tools: {agent.tools.join(", ")}</div>
                  </div>
                </div>

                {/* Recent activity */}
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Recent Activity</div>
                  <div className="space-y-0.5">
                    {agent.recentActivity.slice(0, 5).map((entry, i) => (
                      <div key={i} className="text-xs text-muted-foreground">
                        <span>[{entry.timestamp}]</span> {entry.action}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex gap-6 text-xs text-muted-foreground">
                  <span>tokens: {(agent.totalTokens / 1000).toFixed(0)}k</span>
                  <span>cost: ${agent.totalCost.toFixed(2)}</span>
                  <span>uptime: {agent.uptime}</span>
                  <span>tasks: {agent.tasksCompleted}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <GlitchText className="text-xs text-muted-foreground hover:text-foreground" as="button">
                    {"> restart"}
                  </GlitchText>
                  <GlitchText className="text-xs text-muted-foreground hover:text-foreground" as="button">
                    {"> pause"}
                  </GlitchText>
                  <GlitchText className="text-xs text-muted-foreground hover:text-foreground" as="button">
                    {"> delete"}
                  </GlitchText>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Footer */}
      <div className="text-muted-foreground/50 text-xs">
        └{"─".repeat(16)}┴{"─".repeat(10)}┴{"─".repeat(17)}┴{"─".repeat(8)}┴{"─".repeat(9)}┘
      </div>
    </div>
  );
}
