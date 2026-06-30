"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EASE } from "@/lib/utils";
import { ASSETS } from "@/constants/assets";
import { QuickBooking } from "./quick-booking";

const word = {
  hidden: { opacity: 0, y: 40, rotateX: -40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.9, delay: 0.3 + i * 0.12, ease: EASE },
  }),
};

const headline = ["Experience", "Luxury", "Beyond", "Expectations"];

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={ASSETS.hero.home}
          alt="Maison Royale grand facade"
          fill
          priority
          sizes="100vw"
          className="animate-kenburns object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]" />
      </div>

      <div className="container-luxe relative z-10 pt-24 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-luxe text-gold-soft"
        >
          <span className="h-px w-10 bg-gold" />
          Five-Star Luxury Since 1962
          <span className="h-px w-10 bg-gold" />
        </motion.div>

        <h1 className="font-display text-5xl font-medium leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl">
          {headline.map((w, i) => (
            <motion.span
              key={w}
              custom={i}
              variants={word}
              initial="hidden"
              animate="visible"
              className="mr-3 inline-block"
            >
              {i === 1 ? <span className="text-gradient-gold">{w}</span> : w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mx-auto mt-6 max-w-xl text-base text-white/80 md:text-lg"
        >
          A sanctuary of timeless elegance — where every stay, celebration and
          gathering becomes an unforgettable memory.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Button href="/book" size="lg">Book Rooms</Button>
          <Button href="/weddings" size="lg" variant="light">Book Wedding</Button>
          <Button href="/restaurant" size="lg" variant="light">Reserve Restaurant</Button>
          <Button href="/banquet" size="lg" variant="light">Explore Banquet</Button>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-8">
        <QuickBooking />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 1.6 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-44 left-1/2 z-10 -translate-x-1/2 text-white/60 sm:bottom-48"
      >
        <ChevronDown className="size-6" />
      </motion.div>
    </section>
  );
}
