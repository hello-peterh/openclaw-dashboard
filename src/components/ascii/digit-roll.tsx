"use client";

import { cn } from "@/lib/utils";
import { useDigitRoll } from "@/hooks/use-digit-roll";

interface DigitRollProps {
  value: number;
  prefix?: string;
  decimals?: number;
  className?: string;
}

export function DigitRoll({
  value,
  prefix = "",
  decimals = 0,
  className,
}: DigitRollProps) {
  const displayValue = useDigitRoll(value);

  return (
    <span className={cn("font-mono tabular-nums", className)}>
      {prefix}
      {displayValue.toFixed(decimals)}
    </span>
  );
}
