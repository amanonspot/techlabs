"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

import type { CaseStudy } from "@/types";
import { TagFilter } from "@/components/ui/TagFilter";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";

interface CaseStudyGridProps {
  items: CaseStudy[];
}

export function CaseStudyGrid({ items }: CaseStudyGridProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const currentFilter = searchParams.get("filter") || "All";

  const tags = useMemo(() => {
    const all = new Set<string>();
    items.forEach((item) => {
      all.add(item.sector);
      item.services.forEach((service) => all.add(service));
    });

    return ["All", ...Array.from(all)];
  }, [items]);

  const filtered = useMemo(() => {
    if (currentFilter === "All") return items;
    return items.filter((item) => item.sector === currentFilter || item.services.includes(currentFilter));
  }, [items, currentFilter]);

  const onChange = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tag === "All") {
      params.delete("filter");
    } else {
      params.set("filter", tag);
    }
    router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div className="mt-8">
      <TagFilter tags={tags} active={currentFilter} onChange={onChange} />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <motion.div key={item._id} layout>
            <CaseStudyCard item={item} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
