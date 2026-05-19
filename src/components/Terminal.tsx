"use client";

import { useEffect, useState } from "react";
import { TERMINAL_LINES } from "@/lib/constants";

const TYPE_INTERVAL = 40;
const LINE_PAUSE = 400;
const LOOP_PAUSE = 1200;

export default function Terminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [isLoopPausing, setIsLoopPausing] = useState(false);

  const currentLine = TERMINAL_LINES[lineIndex] ?? "";
  const displayedCurrent = currentLine.slice(0, charIndex);

  useEffect(() => {
    if (isLoopPausing) return;

    if (charIndex < currentLine.length) {
      const timer = setTimeout(() => setCharIndex((c) => c + 1), TYPE_INTERVAL);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      if (lineIndex < TERMINAL_LINES.length - 1) {
        setCompletedLines((prev) => [...prev, currentLine]);
        setLineIndex((i) => i + 1);
        setCharIndex(0);
        return;
      }

      setIsLoopPausing(true);
      setTimeout(() => {
        setCompletedLines([]);
        setLineIndex(0);
        setCharIndex(0);
        setIsLoopPausing(false);
      }, LOOP_PAUSE);
    }, LINE_PAUSE);

    return () => clearTimeout(timer);
  }, [charIndex, currentLine, lineIndex, isLoopPausing]);

  return (
    <div className="mt-8 w-full max-w-xl rounded-xl bg-surface-container p-4 font-mono text-sm">
      <div className="mb-3 flex items-center gap-2 border-b border-white/5 pb-3">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-500" />
        <span className="h-3 w-3 rounded-full bg-green-500" />
        <span className="ml-2 text-xs text-on-surface-variant/70">~/samuel-mendes</span>
      </div>

      <div className="min-h-[120px] space-y-1.5">
        {completedLines.map((line, i) => (
          <p key={`done-${i}`} className="text-secondary">
            <span className="text-primary">{line.slice(0, 2)}</span>
            {line.slice(2)}
          </p>
        ))}
        {!isLoopPausing && (
          <p className="text-secondary">
            <span className="text-primary">{displayedCurrent.slice(0, 2)}</span>
            {displayedCurrent.slice(2)}
            <span className="cursor-blink text-primary">|</span>
          </p>
        )}
      </div>
    </div>
  );
}
