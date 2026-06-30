"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, EASE } from "@/lib/utils";

export function ExperienceSection({
  eyebrow,
  title,
  description,
  image,
  bullets,
  href,
  cta,
  reverse = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  bullets: string[];
  href: string;
  cta: string;
  reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <motion.div
        initial={{ opacity: 0, x: reverse ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: EASE }}
        className={cn("relative", reverse && "lg:order-2")}
      >
        <div className="relative aspect-[5/6] overflow-hidden rounded-3xl shadow-luxe">
          <Image src={image} alt={title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <div className="absolute inset-0 ring-1 ring-inset ring-gold/20" />
        </div>
        <div className="absolute -bottom-6 -right-6 hidden size-32 rounded-3xl border border-gold/40 bg-gold/5 backdrop-blur-sm lg:block" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: reverse ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: EASE }}
        className={cn(reverse && "lg:order-1")}
      >
        <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-luxe text-gold-deep dark:text-gold-soft">
          <span className="h-px w-8 bg-gold" /> {eyebrow}
        </div>
        <h2 className="font-display text-4xl font-medium leading-tight md:text-5xl">{title}</h2>
        <p className="mt-5 text-base leading-relaxed text-muted">{description}</p>
        <ul className="mt-6 grid grid-cols-2 gap-3">
          {bullets.map((b) => (
            <li key={b} className="flex items-center gap-2.5 text-sm">
              <span className="grid size-5 place-items-center rounded-full bg-gold/15 text-gold-deep dark:text-gold">
                <Check className="size-3" />
              </span>
              {b}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href={href} size="lg" variant="outline">
            {cta} <ArrowRight className="size-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
