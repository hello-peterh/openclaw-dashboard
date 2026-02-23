"use client";

import { useState, useEffect, useRef } from "react";

export function useTypewriter(text: string, speed: number = 30) {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const indexRef = useRef(0);
  const prevTextRef = useRef(text);

  useEffect(() => {
    if (text !== prevTextRef.current) {
      indexRef.current = 0;
      setDisplayText("");
      setIsComplete(false);
      prevTextRef.current = text;
    }

    if (indexRef.current >= text.length) {
      setIsComplete(true);
      return;
    }

    const timer = setTimeout(() => {
      indexRef.current++;
      setDisplayText(text.slice(0, indexRef.current));
      if (indexRef.current >= text.length) {
        setIsComplete(true);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, speed, displayText]);

  return { displayText, isComplete };
}
