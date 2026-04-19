"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";

interface SplitTextProps {
  text: string;
  className?: string;
}

export function SplitText({ text, className }: SplitTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const chars = useMemo(() => text.split(""), [text]);

  useEffect(() => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      ref.current.querySelectorAll("[data-char]"),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.025,
      },
    );
  }, []);

  return (
    <h1 ref={ref} className={className}>
      {chars.map((char, index) => (
        <span key={`${char}-${index}`} data-char style={{ display: "inline-block", whiteSpace: char === " " ? "pre" : "normal" }}>
          {char}
        </span>
      ))}
    </h1>
  );
}
