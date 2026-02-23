import { DailyCost, HeatmapEntry } from "../types";

function generateDailyCosts(): DailyCost[] {
  const costs: DailyCost[] = [];
  const now = new Date();

  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    const baseCost = 1.5 + Math.random() * 3;
    const weekday = date.getDay();
    const weekdayMultiplier = weekday === 0 || weekday === 6 ? 0.3 : 1;
    const cost = +(baseCost * weekdayMultiplier).toFixed(2);
    const tokens = Math.round(cost * 30000 + Math.random() * 10000);

    costs.push({
      date: date.toISOString().split("T")[0],
      cost,
      tokens,
    });
  }

  return costs;
}

export const dailyCosts = generateDailyCosts();

export const todayCost = dailyCosts[dailyCosts.length - 1].cost;
export const yesterdayCost = dailyCosts[dailyCosts.length - 2].cost;
export const monthlyBudget = 100;
export const monthlyCost = +(dailyCosts.reduce((sum, d) => sum + d.cost, 0)).toFixed(2);
export const projectedMonthlyCost = +((monthlyCost / dailyCosts.length) * 30).toFixed(2);

export const costDelta = todayCost > yesterdayCost
  ? { direction: "up" as const, percent: +(((todayCost - yesterdayCost) / yesterdayCost) * 100).toFixed(0) }
  : { direction: "down" as const, percent: +(((yesterdayCost - todayCost) / yesterdayCost) * 100).toFixed(0) };

function generateHeatmap(): HeatmapEntry[] {
  const entries: HeatmapEntry[] = [];
  for (let day = 0; day < 7; day++) {
    for (let hour = 0; hour < 24; hour++) {
      const isWorkHour = hour >= 9 && hour <= 17;
      const isWeekday = day >= 1 && day <= 5;
      const baseIntensity = isWorkHour && isWeekday ? 3 : isWeekday ? 1 : 0;
      const intensity = Math.min(4, Math.max(0, baseIntensity + Math.floor(Math.random() * 2 - 0.5)));
      entries.push({ day, hour, intensity });
    }
  }
  return entries;
}

export const heatmapData = generateHeatmap();
