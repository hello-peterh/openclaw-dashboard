export type AgentStatus = "online" | "idle" | "error";

export interface Agent {
  id: string;
  name: string;
  status: AgentStatus;
  model: string;
  tasksCompleted: number;
  totalCost: number;
  totalTokens: number;
  uptime: string;
  systemPrompt: string;
  tools: string[];
  recentActivity: ActivityEntry[];
}

export interface ActivityEntry {
  timestamp: string;
  agentName: string;
  action: string;
}

export interface ChatSession {
  id: string;
  agentId: string;
  agentName: string;
  messages: ChatMessage[];
  createdAt: string;
  isActive: boolean;
  tokenCount: number;
  cost: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "agent";
  content: string;
  timestamp: string;
  toolUse?: { name: string; duration: string };
}

export interface ModelUsage {
  model: string;
  tokens: number;
  cost: number;
  sessions: number;
  percentage: number;
}

export interface DailyCost {
  date: string;
  cost: number;
  tokens: number;
}

export interface HeatmapEntry {
  day: number;
  hour: number;
  intensity: number;
}
