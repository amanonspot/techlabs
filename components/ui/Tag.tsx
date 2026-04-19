import clsx from "clsx";

interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border border-[var(--border)] bg-white/5 px-2.5 py-1 text-xs text-[var(--text-secondary)]",
        className,
      )}
    >
      {children}
    </span>
  );
}
