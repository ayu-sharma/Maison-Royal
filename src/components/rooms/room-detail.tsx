"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, Maximize, Users, BedDouble, Check, ChevronLeft, ChevronRight,
  Play, Compass, ShieldCheck, ArrowRight,
} from "lucide-react";
import type { Room } from "@/lib/data";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RoomCard } from "@/components/cards/room-card";
import {
  ROOM_DETAIL_TABS as tabs,
  ROOM_SAMPLE_REVIEWS as sampleReviews,
  ROOM_POLICIES as policies,
} from "@/constants/room-detail";

export function RoomDetail({ room, similar }: { room: Room; similar: Room[] }) {
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");

  return (
    <section className="container-luxe py-12">
      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        {/* Gallery + content */}
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-luxe">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image src={room.images[active]} alt={room.name} fill sizes="60vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

            <div className="absolute right-4 top-4 flex gap-2">
              <span className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                <Compass className="size-3.5 text-gold" /> 360° View
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                <Play className="size-3.5 text-gold" /> Video Tour
              </span>
            </div>

            <button
              aria-label="Previous image"
              onClick={() => setActive((p) => (p - 1 + room.images.length) % room.images.length)}
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-gold hover:text-[#1b1714]"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              aria-label="Next image"
              onClick={() => setActive((p) => (p + 1) % room.images.length)}
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-gold hover:text-[#1b1714]"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="mt-3 flex gap-3">
            {room.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`relative aspect-[4/3] w-24 overflow-hidden rounded-xl ring-2 transition-all ${
                  active === i ? "ring-gold" : "ring-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={img} alt={`${room.name} ${i + 1}`} fill sizes="96px" className="object-cover" />
              </button>
            ))}
          </div>

          {/* Tabs */}
          <div className="mt-10 flex gap-1 border-b border-border">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative px-5 py-3 text-sm font-medium transition-colors ${
                  tab === t ? "text-gold-deep dark:text-gold" : "text-muted hover:text-foreground"
                }`}
              >
                {t}
                {tab === t && <motion.span layoutId="room-tab" className="absolute inset-x-0 -bottom-px h-0.5 bg-gold" />}
              </button>
            ))}
          </div>

          <div className="py-7">
            {tab === "Overview" && (
              <div className="space-y-4">
                <p className="text-base leading-relaxed text-muted">{room.description}</p>
                <p className="text-base leading-relaxed text-muted">
                  Every detail has been considered — from the curated minibar to the
                  hand-pressed linens — ensuring your stay is nothing short of extraordinary.
                  Live availability is reflected in real time below.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { icon: Maximize, label: "Size", val: room.size },
                    { icon: Users, label: "Occupancy", val: room.occupancy },
                    { icon: BedDouble, label: "Bed", val: room.bed },
                    { icon: Star, label: "Rating", val: `${room.rating} / 5` },
                  ].map((s) => (
                    <div key={s.label} className="rounded-2xl border border-border bg-card p-4">
                      <s.icon className="mb-2 size-5 text-gold" />
                      <p className="text-xs text-muted">{s.label}</p>
                      <p className="font-medium">{s.val}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === "Amenities" && (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {room.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-sm">
                    <Check className="size-4 text-gold" /> {a}
                  </li>
                ))}
              </ul>
            )}
            {tab === "Policies" && (
              <ul className="space-y-3">
                {policies.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-muted">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold" /> {p}
                  </li>
                ))}
              </ul>
            )}
            {tab === "Reviews" && (
              <div className="space-y-4">
                {sampleReviews.map((r) => (
                  <div key={r.name} className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{r.name}</p>
                      <div className="flex gap-0.5">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="size-4 fill-gold text-gold" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-muted">{r.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Booking sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-gold/25 bg-card p-7 shadow-luxe">
            <div className="flex items-center justify-between">
              <Badge variant="solid">{room.category}</Badge>
              <span className="flex items-center gap-1 text-sm">
                <Star className="size-4 fill-gold text-gold" /> {room.rating}
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-medium">{room.name}</h1>
            <p className="mt-3">
              <span className="font-display text-4xl font-semibold text-gold-deep dark:text-gold">
                {formatINR(room.price)}
              </span>
              <span className="text-muted"> / night</span>
            </p>

            <div className="my-6 rounded-2xl border border-border p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gold-deep dark:text-gold-soft">
                Live Availability
              </p>
              <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                  <span key={i} className="text-muted">{d}</span>
                ))}
                {Array.from({ length: 28 }).map((_, i) => {
                  const booked = [3, 4, 11, 18, 19, 25].includes(i);
                  return (
                    <span
                      key={i}
                      className={`grid aspect-square place-items-center rounded-md text-[11px] ${
                        booked
                          ? "bg-border text-muted line-through"
                          : "bg-gold/10 text-gold-deep dark:text-gold"
                      }`}
                    >
                      {i + 1}
                    </span>
                  );
                })}
              </div>
              <p className="mt-3 text-[11px] text-muted">Gold dates available · grey dates booked</p>
            </div>

            <Button href={`/book?type=${room.slug}`} size="lg" className="w-full">
              Book This Room
            </Button>
            <p className="mt-3 text-center text-xs text-muted">No prepayment needed · Pay at hotel option available</p>
          </div>
        </aside>
      </div>

      {/* Similar rooms */}
      {similar.length > 0 && (
        <div className="mt-24">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-3xl font-medium md:text-4xl">Similar Rooms</h2>
            <Link href="/rooms" className="flex items-center gap-1.5 text-sm font-medium text-gold-deep hover:text-gold dark:text-gold">
              All Rooms <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {similar.map((r, i) => (
              <RoomCard key={r.slug} room={r} index={i} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
