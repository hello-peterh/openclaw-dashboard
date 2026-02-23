"use client";

import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

const pageTitles: Record<string, string> = {
  "/": "overview",
  "/agents": "agents",
  "/chat": "chat",
  "/analytics": "analytics",
};

export function TopBar() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "dashboard";

  return (
    <header className="h-12 border-b border-border flex items-center justify-between px-4 bg-card/50 backdrop-blur-sm">
      <div className="font-mono text-sm text-muted-foreground">
        {">"} {title}
      </div>
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs text-muted-foreground flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-foreground/60 animate-pulse-green" />
          connected
        </span>
        <ThemeToggle />
      </div>
    </header>
  );
}
