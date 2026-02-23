"use client";

import { cn } from "@/lib/utils";
import { useTypewriter } from "@/hooks/use-typewriter";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  className?: string;
  onComplete?: () => void;
  showCursor?: boolean;
}

export function TypewriterText({
  text,
  speed = 30,
  className,
  showCursor = true,
}: TypewriterTextProps) {
  const { displayText, isComplete } = useTypewriter(text, speed);

  return (
    <span className={cn("font-mono", className)}>
      {displayText}
      {showCursor && (
        <span
          className={cn(
            "inline-block w-[0.6em] h-[1.1em] bg-foreground align-text-bottom ml-px",
            isComplete ? "animate-blink" : ""
          )}
        />
      )}
    </span>
  );
}
