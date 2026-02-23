import { ActivityEntry } from "../types";

export const recentActivity: ActivityEntry[] = [
  { timestamp: "14:32:07", agentName: "agent-alpha", action: "completed task #47 — refactored auth module" },
  { timestamp: "14:31:55", agentName: "test-runner", action: "awaiting approval — wants to run integration suite" },
  { timestamp: "14:30:12", agentName: "code-reviewer", action: "reviewing PR #128 — payment integration" },
  { timestamp: "14:29:10", agentName: "test-runner", action: "wrote 3 new tests for PaymentService" },
  { timestamp: "14:28:15", agentName: "agent-alpha", action: "read_file src/auth/middleware.ts" },
  { timestamp: "14:25:03", agentName: "agent-alpha", action: "started task #47" },
  { timestamp: "14:22:08", agentName: "code-reviewer", action: "completed review of PR #127" },
  { timestamp: "14:20:44", agentName: "test-runner", action: "bash: pytest tests/ -v — 42 passed, 0 failed" },
  { timestamp: "14:15:33", agentName: "code-reviewer", action: "flagged SQL injection risk in query.ts:42" },
  { timestamp: "14:12:41", agentName: "agent-alpha", action: "completed task #46 — fixed CORS headers" },
  { timestamp: "13:58:22", agentName: "agent-alpha", action: "bash: npm run test" },
  { timestamp: "13:45:18", agentName: "test-runner", action: "completed test suite — all green" },
  { timestamp: "13:30:05", agentName: "docs-writer", action: "updated README.md with new API endpoints" },
  { timestamp: "13:15:00", agentName: "deploy-bot", action: "ERROR: lost connection to deployment target" },
  { timestamp: "13:14:22", agentName: "deploy-bot", action: "attempting SSH to staging-01..." },
  { timestamp: "13:10:05", agentName: "deploy-bot", action: "started deployment of v2.4.1 to staging" },
  { timestamp: "12:55:30", agentName: "agent-alpha", action: "completed task #45 — added rate limiting" },
  { timestamp: "12:45:00", agentName: "docs-writer", action: "updated API reference for /users endpoint" },
  { timestamp: "12:30:22", agentName: "docs-writer", action: "generated JSDoc for auth module" },
  { timestamp: "12:15:10", agentName: "test-runner", action: "bash: npm run lint — 0 errors, 2 warnings" },
];
