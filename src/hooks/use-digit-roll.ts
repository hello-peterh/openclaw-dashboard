"use client";

import { useState, useEffect, useRef } from "react";

export function useDigitRoll(target: number, duration: number = 500) {
  const [current, setCurrent] = useState(target);
  const animRef = useRef<number | null>(null);
  const startRef = useRef(target);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (current === target && startRef.current === target) return;

    startRef.current = current;
    startTimeRef.current = null;

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      const value = startRef.current + (target - startRef.current) * eased;
      setCurrent(value);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setCurrent(target);
      }
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  return current;
}
