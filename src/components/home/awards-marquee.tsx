"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { awards } from "@/lib/data";

export function AwardsMarquee() {
  const items = [...awards, ...awards];
  return (
    <div className="relative overflow-hidden py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <motion.div
        className="flex gap-14"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 28 }}
      >
        {items.map((a, i) => (
          <div key={i} className="flex shrink-0 items-center gap-3 text-muted">
            <Award className="size-7 text-gold" />
            <div>
              <p className="font-display text-lg leading-none text-foreground">{a.title}</p>
              <p className="text-xs uppercase tracking-wider text-gold-deep dark:text-gold-soft">{a.year}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
