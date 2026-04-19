"use client";

import { useEffect, useState } from "react";

import { ButtonLink } from "@/components/ui/Button";

export function FloatingCtaButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      setVisible(ratio > 0.4);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden md:block">
      <ButtonLink href="/contact">Book a Strategy Call</ButtonLink>
    </div>
  );
}
