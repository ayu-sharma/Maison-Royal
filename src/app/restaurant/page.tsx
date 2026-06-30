"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { ReservationForm } from "@/components/forms/reservation-form";
import { menu } from "@/lib/data";
import { ASSETS } from "@/constants/assets";
import { MENU_CATEGORIES as cats, DIET_FILTERS as dietFilters } from "@/constants/restaurant";
import { formatINR } from "@/lib/utils";

export default function RestaurantPage() {
  const [cat, setCat] = useState("All");
  const [diet, setDiet] = useState("All");

  const filtered = menu.filter((m) => {
    const catOk = cat === "All" || m.category === cat || (cat === "Chef's Special" && m.special);
    const dietOk = diet === "All" || (diet === "Veg" ? m.veg : !m.veg);
    return catOk && dietOk;
  });

  return (
    <>
      <PageHero
        crumb="Restaurant"
        title="The Gilded Table"
        subtitle="Where culinary artistry meets impeccable service in an atmosphere of refined elegance."
        image={ASSETS.pageHero.restaurant}
      />

      {/* Chef intro */}
      <section className="container-luxe py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-luxe">
              <Image
                src={ASSETS.restaurant.chef}
                alt="Executive Chef"
                fill
                sizes="50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Meet the Chef"
              title="Chef Arnaud Leclerc"
              subtitle="A two-decade odyssey through the kitchens of Paris, Tokyo and Mumbai, Chef Arnaud blends classical French technique with the soul of Indian spice."
            />
            <Reveal delay={3}>
              <blockquote className="mt-6 border-l-2 border-gold pl-5 font-display text-2xl italic text-foreground">
                “Every plate is a memory waiting to be made.”
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="bg-background-alt py-20">
        <div className="container-luxe">
          <SectionHeading eyebrow="Our Menu" title="A Feast for the Senses" />

          <div className="mt-10 flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-2">
              {cats.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-full border px-4 py-2 text-xs uppercase tracking-wider transition-all ${
                    cat === c ? "border-gold bg-gold-gradient text-[#1b1714]" : "border-border text-muted hover:border-gold/50"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {dietFilters.map((d) => (
                <button
                  key={d}
                  onClick={() => setDiet(d)}
                  className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-all ${
                    diet === d ? "bg-foreground text-background" : "text-muted hover:text-foreground"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <motion.article
                layout
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (i % 3) * 0.05 }}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-luxe"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={item.image} alt={item.name} fill sizes="33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  {item.special && <span className="absolute left-3 top-3"><Badge variant="solid">Chef&apos;s Special</Badge></span>}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-medium">{item.name}</h3>
                    <Badge variant={item.veg ? "veg" : "nonveg"}>{item.veg ? "Veg" : "Non-Veg"}</Badge>
                  </div>
                  <p className="mt-1.5 text-sm text-muted">{item.desc}</p>
                  <p className="mt-3 font-display text-xl font-semibold text-gold-deep dark:text-gold">{formatINR(item.price)}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Reservation */}
      <section className="container-luxe py-20">
        <div className="mx-auto max-w-2xl rounded-3xl border border-gold/25 bg-card p-8 shadow-luxe md:p-10">
          <SectionHeading eyebrow="Book a Table" title="Reserve Your Experience" />
          <div className="mt-8">
            <ReservationForm context="Table" />
          </div>
        </div>
      </section>
    </>
  );
}
