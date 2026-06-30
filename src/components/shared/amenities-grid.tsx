"use client";

import { motion } from "framer-motion";
import {
  Waves, Flower2, Dumbbell, Baby, Wifi, Shirt, Zap, Car, Plane,
  Briefcase, Presentation, Martini, type LucideIcon,
} from "lucide-react";
import { amenities } from "@/lib/data";

const icons: Record<string, LucideIcon> = {
  Waves, Flower2, Dumbbell, Baby, Wifi, Shirt, Zap, Car, Plane, Briefcase, Presentation, Martini,
};

export function AmenitiesGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {amenities.map((a, i) => {
        const Icon = icons[a.icon] ?? Wifi;
        return (
          <motion.div
            key={a.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
            className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-gold"
          >
            <div className="mb-4 grid size-12 place-items-center rounded-xl bg-gold/10 text-gold-deep transition-colors group-hover:bg-gold-gradient group-hover:text-[#1b1714] dark:text-gold">
              <Icon className="size-6" />
            </div>
            <h3 className="font-display text-xl font-medium">{a.name}</h3>
            <p className="mt-1.5 text-sm text-muted">{a.desc}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
