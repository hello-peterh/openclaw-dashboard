"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

interface AsciiSpinnerProps {
  className?: string;
  speed?: number;
}

export function AsciiSpinner({ className, speed = 80 }: AsciiSpinnerProps) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((f) => (f + 1) % FRAMES.length);
    }, speed);
    return () => clearInterval(interval);
  }, [speed]);

  return (
    <span className={cn("font-mono inline-block", className)}>
      {FRAMES[frame]}
    </span>
  );
}
