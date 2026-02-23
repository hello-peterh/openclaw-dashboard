"use client";

import { useState } from "react";
import { agents } from "@/lib/mock-data/agents";
import { AgentTable } from "@/components/agents/agent-table";

export default function AgentsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-4 max-w-7xl">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <button className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
          {">"} create_agent_
          <span className="w-2 h-4 bg-foreground animate-blink inline-block ml-0.5 align-text-bottom" />
        </button>
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="search agents..."
            className="font-mono text-sm bg-transparent border border-border px-3 py-1.5 focus:outline-none focus:border-foreground/50 transition-colors w-64 placeholder:text-muted-foreground/50"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-3.5 bg-foreground animate-blink" />
        </div>
      </div>

      {/* Agent table */}
      <AgentTable agents={agents} searchQuery={searchQuery} />
    </div>
  );
}
