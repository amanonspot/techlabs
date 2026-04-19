"use client";

import Link from "next/link";
import { forwardRef, useMemo } from "react";
import clsx from "clsx";

type Variant = "primary" | "ghost" | "outline";

interface SharedProps {
  variant?: Variant;
  className?: string;
  magnetic?: boolean;
}

type ButtonProps = SharedProps & React.ButtonHTMLAttributes<HTMLButtonElement>;
type LinkProps = SharedProps & { href: string; children: React.ReactNode };

const base =
  "inline-flex items-center justify-center rounded-[var(--radius-md)] px-4 py-2 text-sm font-medium transition-transform duration-300 focus-ring";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] border border-transparent shadow-[0_0_0_1px_var(--accent)]",
  ghost: "bg-transparent text-[var(--text-primary)] hover:bg-white/5 border border-transparent",
  outline: "bg-transparent text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--border-hover)]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", className, magnetic = false, onMouseMove, onMouseLeave, ...props },
  ref,
) {
  const classes = useMemo(() => clsx(base, variants[variant], className), [variant, className]);

  return (
    <button
      ref={ref}
      className={classes}
      onMouseMove={(event) => {
        if (magnetic) {
          const rect = event.currentTarget.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          event.currentTarget.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
        }
        onMouseMove?.(event);
      }}
      onMouseLeave={(event) => {
        if (magnetic) {
          event.currentTarget.style.transform = "translate(0, 0)";
        }
        onMouseLeave?.(event);
      }}
      {...props}
    />
  );
});

export function ButtonLink({ href, variant = "primary", className, children, magnetic }: LinkProps) {
  return (
    <Link href={href} className={clsx(base, variants[variant], className)} data-magnetic={magnetic ? "true" : "false"}>
      {children}
    </Link>
  );
}
