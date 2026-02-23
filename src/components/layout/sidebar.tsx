"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Bot, MessageSquare, BarChart3, ChevronsLeft, ChevronsRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "overview", icon: Home },
  { href: "/agents", label: "agents", icon: Bot },
  { href: "/chat", label: "chat", icon: MessageSquare },
  { href: "/analytics", label: "analytics", icon: BarChart3 },
];

const ASCII_LOGO = `  ,__,
  (o o)
 / \\_/ \\
/_/|\\_\\_\\`;

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "h-screen border-r border-border flex flex-col bg-card transition-all duration-300 shrink-0",
        collapsed ? "w-14" : "w-52"
      )}
    >
      {/* Logo */}
      <div className="p-3 border-b border-border">
        {collapsed ? (
          <div className="text-center text-lg">🦞</div>
        ) : (
          <pre className="text-[10px] leading-tight text-muted-foreground font-mono select-none">
            {ASCII_LOGO}
          </pre>
        )}
      </div>

      {/* Divider */}
      {!collapsed && (
        <div className="px-2 text-muted-foreground/30 font-mono text-xs">
          ├{"─".repeat(22)}┤
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 py-2 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 font-mono text-sm transition-colors",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon size={16} strokeWidth={1.5} />
              {!collapsed && (
                <span>
                  {isActive ? `[${item.label}]` : `${item.label}`}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="p-3 border-t border-border text-muted-foreground hover:text-foreground transition-colors font-mono text-sm flex items-center justify-center cursor-pointer"
      >
        {collapsed ? (
          <ChevronsRight size={14} />
        ) : (
          <ChevronsLeft size={14} />
        )}
      </button>
    </aside>
  );
}
