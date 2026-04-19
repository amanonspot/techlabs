"use client";

import clsx from "clsx";

interface TagFilterProps {
  tags: string[];
  active: string;
  onChange: (tag: string) => void;
}

export function TagFilter({ tags, active, onChange }: TagFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onChange(tag)}
          className={clsx(
            "rounded-full border px-3 py-1.5 text-sm transition",
            active === tag
              ? "border-[var(--accent)] bg-[var(--accent)] text-white"
              : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-hover)]",
          )}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
