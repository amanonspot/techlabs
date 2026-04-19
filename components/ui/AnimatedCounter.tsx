"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  label: string;
  duration?: number;
}

function parseValue(raw: string) {
  const match = raw.match(/^([^\d-]*)([\d.]+)(.*)$/);
  if (!match) {
    return { prefix: "", number: 0, suffix: raw, decimals: 0 };
  }

  const prefix = match[1] || "";
  const numeric = match[2] || "0";
  const suffix = match[3] || "";
  const number = Number(numeric);
  const decimals = numeric.includes(".") ? numeric.split(".")[1].length : 0;

  return { prefix, number, suffix, decimals };
}

export function AnimatedCounter({ value, label, duration = 2000 }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20% 0px" });
  const parsed = useMemo(() => parseValue(value), [value]);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      setDisplay(parsed.number * progress);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [duration, isInView, parsed.number]);

  return (
    <div ref={ref} className="card p-5">
      <div className="text-3xl font-semibold">
        {parsed.prefix}
        {display.toFixed(parsed.decimals)}
        {parsed.suffix}
      </div>
      <div className="mt-2 text-sm text-[var(--text-secondary)]">{label}</div>
    </div>
  );
}
