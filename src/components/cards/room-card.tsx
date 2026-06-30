"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Maximize, Users, BedDouble, ArrowRight } from "lucide-react";
import type { Room } from "@/lib/data";
import { formatINR, EASE } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function RoomCard({ room, index = 0 }: { room: Room; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
      className="group overflow-hidden rounded-2xl border border-border bg-card shadow-luxe"
    >
      <Link href={`/rooms/${room.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={room.images[0]}
          alt={room.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70" />
        <div className="absolute left-4 top-4">
          <Badge variant="solid">{room.category}</Badge>
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-black/40 px-3 py-1 text-xs text-white backdrop-blur-md">
          <Star className="size-3.5 fill-gold text-gold" />
          {room.rating} · {room.reviews} reviews
        </div>
      </Link>

      <div className="p-6">
        <h3 className="font-display text-2xl font-medium">{room.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{room.description}</p>

        <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5"><Maximize className="size-4 text-gold" />{room.size}</span>
          <span className="flex items-center gap-1.5"><Users className="size-4 text-gold" />{room.occupancy}</span>
          <span className="flex items-center gap-1.5"><BedDouble className="size-4 text-gold" />{room.bed}</span>
        </div>

        <div className="mt-6 flex items-end justify-between border-t border-border pt-5">
          <div>
            <span className="text-xs text-muted">From</span>
            <p className="font-display text-2xl font-semibold text-gold-deep dark:text-gold">
              {formatINR(room.price)}
              <span className="text-sm font-normal text-muted"> / night</span>
            </p>
          </div>
          <Link
            href={`/rooms/${room.slug}`}
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-gold"
          >
            Details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
