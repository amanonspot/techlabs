"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";

export function ExitIntentPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) {
        setOpen(true);
      }
    };

    window.addEventListener("mouseout", onMouseLeave);
    return () => window.removeEventListener("mouseout", onMouseLeave);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-black/70 p-4">
      <div className="surface w-full max-w-md p-6">
        <h2 className="text-2xl font-medium">Before you go</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Want a free funnel audit checklist? Drop your email and we will send it over.
        </p>
        <div className="mt-4 flex justify-end">
          <Button onClick={() => setOpen(false)}>Continue browsing</Button>
        </div>
      </div>
    </div>
  );
}
