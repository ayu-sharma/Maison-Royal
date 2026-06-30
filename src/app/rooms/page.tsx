"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/shared/page-hero";
import { RoomCard } from "@/components/cards/room-card";
import { rooms } from "@/lib/data";
import { ASSETS } from "@/constants/assets";

const categories = ["All", ...new Set(rooms.map((r) => r.category))];

export default function RoomsPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? rooms : rooms.filter((r) => r.category === active);

  return (
    <>
      <PageHero
        crumb="Rooms & Suites"
        title="Rooms & Suites"
        subtitle="Six tiers of refined living, from heritage rooms to the palatial Presidential Suite."
        image={ASSETS.pageHero.rooms}
      />

      <section className="container-luxe py-16">
        <div className="mb-12 flex flex-wrap justify-center gap-2.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-5 py-2.5 text-xs font-medium uppercase tracking-wider transition-all ${
                active === c
                  ? "border-gold bg-gold-gradient text-[#1b1714]"
                  : "border-border text-muted hover:border-gold/50 hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((room, i) => (
            <RoomCard key={room.slug} room={room} index={i} />
          ))}
        </motion.div>
      </section>
    </>
  );
}
