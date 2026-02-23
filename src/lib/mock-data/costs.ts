import { DailyCost, HeatmapEntry } from "../types";

// Use seeded/deterministic data instead of Math.random() to avoid hydration mismatches
const DAILY_COSTS: DailyCost[] = [
  { date: "2026-01-25", cost: 0.52, tokens: 20600 },
  { date: "2026-01-26", cost: 0.41, tokens: 17300 },
  { date: "2026-01-27", cost: 2.84, tokens: 95200 },
  { date: "2026-01-28", cost: 3.12, tokens: 103600 },
  { date: "2026-01-29", cost: 2.67, tokens: 90100 },
  { date: "2026-01-30", cost: 3.45, tokens: 113500 },
  { date: "2026-01-31", cost: 2.91, tokens: 97300 },
  { date: "2026-02-01", cost: 0.63, tokens: 23900 },
  { date: "2026-02-02", cost: 0.38, tokens: 16400 },
  { date: "2026-02-03", cost: 3.21, tokens: 106300 },
  { date: "2026-02-04", cost: 2.58, tokens: 87400 },
  { date: "2026-02-05", cost: 4.12, tokens: 133600 },
  { date: "2026-02-06", cost: 3.67, tokens: 120100 },
  { date: "2026-02-07", cost: 2.89, tokens: 96700 },
  { date: "2026-02-08", cost: 0.71, tokens: 26300 },
  { date: "2026-02-09", cost: 0.45, tokens: 18500 },
  { date: "2026-02-10", cost: 3.54, tokens: 116200 },
  { date: "2026-02-11", cost: 2.73, tokens: 91900 },
  { date: "2026-02-12", cost: 3.88, tokens: 126400 },
  { date: "2026-02-13", cost: 4.21, tokens: 136300 },
  { date: "2026-02-14", cost: 3.15, tokens: 104500 },
  { date: "2026-02-15", cost: 0.58, tokens: 22400 },
  { date: "2026-02-16", cost: 0.33, tokens: 14900 },
  { date: "2026-02-17", cost: 2.94, tokens: 98200 },
  { date: "2026-02-18", cost: 3.76, tokens: 122800 },
  { date: "2026-02-19", cost: 4.05, tokens: 131500 },
  { date: "2026-02-20", cost: 3.42, tokens: 112600 },
  { date: "2026-02-21", cost: 2.88, tokens: 96400 },
  { date: "2026-02-22", cost: 3.19, tokens: 105700 },
  { date: "2026-02-23", cost: 3.67, tokens: 120100 },
];

export const dailyCosts = DAILY_COSTS;

export const todayCost = 3.67;
export const yesterdayCost = 3.19;
export const monthlyBudget = 100;
export const monthlyCost = +(dailyCosts.reduce((sum, d) => sum + d.cost, 0)).toFixed(2);
export const projectedMonthlyCost = +((monthlyCost / dailyCosts.length) * 30).toFixed(2);

export const costDelta = {
  direction: "up" as const,
  percent: 15,
};

// Deterministic heatmap data
const HEATMAP_RAW: number[][] = [
  // Sun
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  // Mon
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 3, 3, 3, 3, 3, 3, 2, 2, 1, 0, 0, 0, 0, 0],
  // Tue
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 4, 3, 3, 4, 3, 3, 2, 1, 0, 0, 0, 0, 0],
  // Wed
  [0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 2, 3, 3, 3, 2, 2, 1, 0, 0, 0, 0, 0],
  // Thu
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 3, 4, 3, 3, 3, 3, 4, 3, 2, 1, 1, 0, 0, 0, 0],
  // Fri
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 3, 3, 3, 2, 3, 3, 2, 1, 1, 0, 0, 0, 0, 0],
  // Sat
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

export const heatmapData: HeatmapEntry[] = HEATMAP_RAW.flatMap((hours, day) =>
  hours.map((intensity, hour) => ({ day, hour, intensity }))
);
