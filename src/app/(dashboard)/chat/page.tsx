"use client";

import { useState } from "react";
import { chatSessions } from "@/lib/mock-data/sessions";
import { ChatSession } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AsciiProgressBar } from "@/components/ascii/ascii-progress-bar";
import { DigitRoll } from "@/components/ascii/digit-roll";

function ToolUseBlock({ name, duration }: { name: string; duration: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="font-mono text-xs text-muted-foreground cursor-pointer my-1"
      onClick={() => setExpanded(!expanded)}
    >
      <div>{">"} executing: {name}</div>
      <div>└─ completed in {duration}</div>
    </div>
  );
}

function MessageBubble({ message, isLatest }: { message: ChatSession["messages"][0]; isLatest: boolean }) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex flex-col mb-3", isUser ? "items-end" : "items-start")}>
      <div
        className={cn(
          "max-w-[80%] px-3 py-2 text-sm",
          isUser
            ? "bg-muted/50 rounded-lg"
            : "bg-transparent"
        )}
      >
        {message.toolUse && (
          <ToolUseBlock name={message.toolUse.name} duration={message.toolUse.duration} />
        )}
        <div className="whitespace-pre-wrap">{message.content}</div>
      </div>
      <span className="font-mono text-[10px] text-muted-foreground/50 mt-0.5 px-1">
        [{message.timestamp}]
      </span>
    </div>
  );
}

export default function ChatPage() {
  const [selectedId, setSelectedId] = useState(chatSessions[0].id);
  const [inputValue, setInputValue] = useState("");

  const selectedSession = chatSessions.find((s) => s.id === selectedId)!;

  return (
    <div className="flex h-[calc(100vh-7rem)] max-w-7xl gap-0">
      {/* Session List */}
      <div className="w-72 shrink-0 border-r border-border overflow-y-auto">
        <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider p-3">
          Sessions
        </div>
        {chatSessions.map((session, i) => (
          <div key={session.id}>
            <button
              onClick={() => setSelectedId(session.id)}
              className={cn(
                "w-full text-left px-3 py-2.5 font-mono text-xs transition-colors cursor-pointer",
                selectedId === session.id
                  ? "bg-muted/50 text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              )}
            >
              <div className="flex items-center gap-1.5">
                <span className="font-bold">{session.agentName}</span>
                {session.isActive && (
                  <span className="w-1.5 h-3 bg-foreground animate-blink inline-block" />
                )}
              </div>
              <div className="truncate text-muted-foreground/60 mt-0.5">
                {session.messages[session.messages.length - 1]?.content.slice(0, 50)}...
              </div>
              <div className="text-muted-foreground/40 mt-0.5">
                {session.messages[session.messages.length - 1]?.timestamp}
              </div>
            </button>
            {i < chatSessions.length - 1 && (
              <div className="text-muted-foreground/20 font-mono text-xs px-1">
                ├{"─".repeat(30)}┤
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Chat View */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <div className="h-10 border-b border-border flex items-center justify-between px-4 shrink-0">
          <div className="font-mono text-xs text-muted-foreground">
            {selectedSession.agentName} · {
              chatSessions.find(s => s.id === selectedId) &&
              (() => {
                const agent = chatSessions.find(s => s.id === selectedId);
                return agent?.agentName;
              })()
            }
          </div>
          <div className="flex items-center gap-4 font-mono text-xs">
            <AsciiProgressBar
              value={Math.min(100, (selectedSession.tokenCount / 20000) * 100)}
              width={10}
              showPercent={false}
              className="text-xs"
            />
            <span className="text-muted-foreground">
              {(selectedSession.tokenCount / 1000).toFixed(1)}k tokens
            </span>
            <DigitRoll
              value={selectedSession.cost}
              prefix="$"
              decimals={2}
              className="text-xs text-muted-foreground"
            />
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {selectedSession.messages.map((msg, i) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isLatest={i === selectedSession.messages.length - 1}
            />
          ))}
        </div>

        {/* Input */}
        <div className="border-t border-border p-3 flex items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground shrink-0">
            @{selectedSession.agentName} ▾
          </span>
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="> type a message..."
              className="w-full font-mono text-sm bg-transparent border border-border px-3 py-1.5 focus:outline-none focus:border-foreground/50 transition-colors placeholder:text-muted-foreground/40"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-3.5 bg-foreground animate-blink" />
          </div>
          <button className="font-mono text-xs text-muted-foreground hover:text-foreground border border-border px-3 py-1.5 transition-colors cursor-pointer">
            [SEND]
          </button>
        </div>
      </div>
    </div>
  );
}
