"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (dir: number) =>
    setI((p) => (p + dir + testimonials.length) % testimonials.length);

  return (
    <div className="mx-auto mt-12 max-w-3xl">
      <div className="relative rounded-3xl border border-gold/20 bg-card p-8 shadow-luxe md:p-12">
        <Quote className="absolute -top-5 left-8 size-12 text-gold/30" />
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <div className="mb-5 flex justify-center gap-1">
              {Array.from({ length: t.rating }).map((_, k) => (
                <Star key={k} className="size-5 fill-gold text-gold" />
              ))}
            </div>
            <p className="font-display text-2xl leading-relaxed text-foreground md:text-3xl">
              “{t.quote}”
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <Image
                src={t.image}
                alt={t.name}
                width={56}
                height={56}
                className="size-14 rounded-full object-cover ring-2 ring-gold/40"
              />
              <div className="text-left">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-muted">{t.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          aria-label="Previous"
          onClick={() => go(-1)}
          className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:border-gold hover:text-gold"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, k) => (
            <button
              key={k}
              aria-label={`Go to testimonial ${k + 1}`}
              onClick={() => setI(k)}
              className={`h-1.5 rounded-full transition-all ${
                k === i ? "w-8 bg-gold" : "w-2 bg-border"
              }`}
            />
          ))}
        </div>
        <button
          aria-label="Next"
          onClick={() => go(1)}
          className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:border-gold hover:text-gold"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
