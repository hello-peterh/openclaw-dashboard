"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface AsciiBorderCardProps {
  children: React.ReactNode;
  className?: string;
  animateOnMount?: boolean;
}

export function AsciiBorderCard({
  children,
  className,
  animateOnMount = true,
}: AsciiBorderCardProps) {
  const [phase, setPhase] = useState<"hidden" | "drawing" | "visible">(
    animateOnMount ? "hidden" : "visible"
  );

  useEffect(() => {
    if (!animateOnMount) return;

    const t1 = setTimeout(() => setPhase("drawing"), 50);
    const t2 = setTimeout(() => setPhase("visible"), 350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [animateOnMount]);

  return (
    <div
      className={cn(
        "relative font-mono",
        phase === "hidden" && "opacity-0",
        phase === "drawing" && "opacity-100",
        className
      )}
    >
      {/* Top border */}
      <div className="flex text-muted-foreground/50 text-xs leading-none">
        <span
          className={cn(
            "transition-opacity duration-100",
            phase === "hidden" ? "opacity-0" : "opacity-100"
          )}
        >
          ┌
        </span>
        <span
          className={cn(
            "flex-1 overflow-hidden transition-all duration-200",
            phase === "hidden" ? "max-w-0" : "max-w-full"
          )}
        >
          {"─".repeat(80)}
        </span>
        <span
          className={cn(
            "transition-opacity duration-100",
            phase === "hidden" ? "opacity-0" : "opacity-100"
          )}
        >
          ┐
        </span>
      </div>

      {/* Content with side borders */}
      <div className="flex">
        <span className="text-muted-foreground/50 text-xs">│</span>
        <div
          className={cn(
            "flex-1 px-4 py-3 transition-opacity duration-200",
            phase === "visible" ? "opacity-100" : "opacity-0"
          )}
        >
          {children}
        </div>
        <span className="text-muted-foreground/50 text-xs">│</span>
      </div>

      {/* Bottom border */}
      <div className="flex text-muted-foreground/50 text-xs leading-none">
        <span
          className={cn(
            "transition-opacity duration-100",
            phase === "hidden" ? "opacity-0" : "opacity-100"
          )}
        >
          └
        </span>
        <span
          className={cn(
            "flex-1 overflow-hidden transition-all duration-200",
            phase === "hidden" ? "max-w-0" : "max-w-full"
          )}
        >
          {"─".repeat(80)}
        </span>
        <span
          className={cn(
            "transition-opacity duration-100",
            phase === "hidden" ? "opacity-0" : "opacity-100"
          )}
        >
          ┘
        </span>
      </div>
    </div>
  );
}
