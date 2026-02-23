"use client";

import { MetricCards } from "@/components/overview/metric-cards";
import { ActivityFeed } from "@/components/overview/activity-feed";
import { AgentRoster } from "@/components/overview/agent-roster";
import { ModelUsageTracker } from "@/components/overview/model-usage-tracker";
import { CostTrendChart } from "@/components/overview/cost-trend-chart";
import { AsciiBorderCard } from "@/components/ascii/ascii-border-card";

export default function OverviewPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      {/* Top row — Metric cards */}
      <MetricCards />

      {/* Middle row — Activity feed + Agent roster */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <AsciiBorderCard>
            <ActivityFeed />
          </AsciiBorderCard>
        </div>
        <div className="lg:col-span-2">
          <AsciiBorderCard>
            <AgentRoster />
          </AsciiBorderCard>
        </div>
      </div>

      {/* Bottom row — Model usage + Cost trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AsciiBorderCard>
          <ModelUsageTracker />
        </AsciiBorderCard>
        <AsciiBorderCard>
          <CostTrendChart />
        </AsciiBorderCard>
      </div>
    </div>
  );
}
