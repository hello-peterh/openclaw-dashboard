"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+-=~";

interface MatrixRainProps {
  density?: number;
  speed?: number;
  className?: string;
}

export function MatrixRain({
  density = 0.03,
  speed = 50,
  className,
}: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: ReturnType<typeof setTimeout>;
    let columns: number[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const colWidth = 14;
      const numCols = Math.floor(canvas.width / colWidth);
      columns = Array.from({ length: numCols }, () =>
        Math.random() > density ? -1 : Math.floor(Math.random() * canvas.height / 14)
      );
    };

    resize();
    window.addEventListener("resize", resize);

    const isDark = document.documentElement.classList.contains("dark");
    const charColor = isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)";
    const bgFade = isDark ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.05)";

    const draw = () => {
      ctx.fillStyle = bgFade;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = charColor;
      ctx.font = "12px monospace";

      columns.forEach((y, i) => {
        if (y < 0) {
          if (Math.random() < 0.001) columns[i] = 0;
          return;
        }

        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        ctx.fillText(char, i * 14, y * 14);

        if (y * 14 > canvas.height && Math.random() > 0.98) {
          columns[i] = -1;
        } else {
          columns[i] = y + 1;
        }
      });

      animId = setTimeout(() => requestAnimationFrame(draw), speed);
    };

    draw();

    return () => {
      clearTimeout(animId);
      window.removeEventListener("resize", resize);
    };
  }, [density, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={cn(
        "absolute inset-0 w-full h-full pointer-events-none z-0",
        className
      )}
    />
  );
}
