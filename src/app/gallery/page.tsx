"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { galleryCategories, gallery } from "@/lib/data";
import { ASSETS } from "@/constants/assets";

export default function GalleryPage() {
  const [cat, setCat] = useState<string>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = cat === "All" ? gallery : gallery.filter((g) => g.cat === cat);

  const move = (dir: number) => {
    if (lightbox === null) return;
    setLightbox((lightbox + dir + items.length) % items.length);
  };

  return (
    <>
      <PageHero
        crumb="Gallery"
        title="Moments in Frame"
        subtitle="A visual journey through the spaces, flavours and celebrations of Maison Royale."
        image={ASSETS.pageHero.gallery}
      />

      <section className="container-luxe py-16">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {galleryCategories.map((c) => (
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

        <motion.div layout className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {items.map((g, i) => (
            <motion.button
              layout
              key={g.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: (i % 6) * 0.04 }}
              onClick={() => setLightbox(i)}
              className="group relative block w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={g.src}
                alt={g.cat}
                width={600}
                height={i % 3 === 0 ? 800 : 600}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-xs font-medium uppercase tracking-wider text-white">{g.cat}</span>
              </span>
            </motion.button>
          ))}
        </motion.div>
      </section>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-4"
            onClick={() => setLightbox(null)}
          >
            <button aria-label="Close" className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-white/30 text-white">
              <X className="size-5" />
            </button>
            <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); move(-1); }} className="absolute left-5 grid size-12 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10">
              <ChevronLeft className="size-6" />
            </button>
            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-[80vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={items[lightbox].src} alt={items[lightbox].cat} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <button aria-label="Next" onClick={(e) => { e.stopPropagation(); move(1); }} className="absolute right-5 grid size-12 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10">
              <ChevronRight className="size-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
