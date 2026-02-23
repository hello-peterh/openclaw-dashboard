import { Agent } from "../types";

export const agents: Agent[] = [
  {
    id: "agent-1",
    name: "agent-alpha",
    status: "online",
    model: "claude-opus-4",
    tasksCompleted: 47,
    totalCost: 12.84,
    totalTokens: 428000,
    uptime: "3d 14h 22m",
    systemPrompt:
      "You are a senior software engineer. Help users with code reviews, debugging, and architecture decisions. Be thorough and precise.",
    tools: ["read_file", "write_file", "bash", "browser", "search"],
    recentActivity: [
      { timestamp: "14:32:07", agentName: "agent-alpha", action: "completed task #47 — refactored auth module" },
      { timestamp: "14:28:15", agentName: "agent-alpha", action: "read_file src/auth/middleware.ts" },
      { timestamp: "14:25:03", agentName: "agent-alpha", action: "started task #47" },
      { timestamp: "14:12:41", agentName: "agent-alpha", action: "completed task #46 — fixed CORS headers" },
      { timestamp: "13:58:22", agentName: "agent-alpha", action: "bash: npm run test" },
    ],
  },
  {
    id: "agent-2",
    name: "code-reviewer",
    status: "online",
    model: "claude-sonnet-4",
    tasksCompleted: 31,
    totalCost: 4.52,
    totalTokens: 301000,
    uptime: "2d 8h 45m",
    systemPrompt:
      "Review code for bugs, security issues, and best practices. Provide actionable feedback with specific line references.",
    tools: ["read_file", "search", "browser"],
    recentActivity: [
      { timestamp: "14:30:12", agentName: "code-reviewer", action: "reviewing PR #128 — payment integration" },
      { timestamp: "14:22:08", agentName: "code-reviewer", action: "completed review of PR #127" },
      { timestamp: "14:15:33", agentName: "code-reviewer", action: "flagged SQL injection risk in query.ts:42" },
    ],
  },
  {
    id: "agent-3",
    name: "docs-writer",
    status: "idle",
    model: "claude-haiku-4",
    tasksCompleted: 18,
    totalCost: 0.67,
    totalTokens: 223000,
    uptime: "1d 4h 10m",
    systemPrompt:
      "Generate and maintain technical documentation. Write clear, concise docs with code examples.",
    tools: ["read_file", "write_file", "search"],
    recentActivity: [
      { timestamp: "12:45:00", agentName: "docs-writer", action: "updated API reference for /users endpoint" },
      { timestamp: "12:30:22", agentName: "docs-writer", action: "generated JSDoc for auth module" },
    ],
  },
  {
    id: "agent-4",
    name: "test-runner",
    status: "online",
    model: "claude-sonnet-4",
    tasksCompleted: 62,
    totalCost: 3.21,
    totalTokens: 214000,
    uptime: "5d 2h 33m",
    systemPrompt:
      "Write and run tests. Focus on edge cases, error handling, and integration tests. Use TDD approach.",
    tools: ["read_file", "write_file", "bash"],
    recentActivity: [
      { timestamp: "14:31:55", agentName: "test-runner", action: "awaiting approval — wants to run integration suite" },
      { timestamp: "14:29:10", agentName: "test-runner", action: "wrote 3 new tests for PaymentService" },
      { timestamp: "14:20:44", agentName: "test-runner", action: "bash: pytest tests/ -v — 42 passed, 0 failed" },
    ],
  },
  {
    id: "agent-5",
    name: "deploy-bot",
    status: "error",
    model: "claude-haiku-4",
    tasksCompleted: 8,
    totalCost: 0.34,
    totalTokens: 113000,
    uptime: "0d 0h 0m",
    systemPrompt:
      "Handle deployment pipelines. Run builds, manage staging/production environments, monitor deploys.",
    tools: ["bash", "browser", "webhook"],
    recentActivity: [
      { timestamp: "13:15:00", agentName: "deploy-bot", action: "ERROR: lost connection to deployment target" },
      { timestamp: "13:14:22", agentName: "deploy-bot", action: "attempting SSH to staging-01..." },
      { timestamp: "13:10:05", agentName: "deploy-bot", action: "started deployment of v2.4.1 to staging" },
    ],
  },
];
