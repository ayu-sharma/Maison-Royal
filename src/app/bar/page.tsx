import Image from "next/image";
import { Music, Disc3, Clock, Wine } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { ReservationForm } from "@/components/forms/reservation-form";
import { cocktails } from "@/lib/data";
import { ASSETS } from "@/constants/assets";
import { formatINR } from "@/lib/utils";

export const metadata = { title: "Bar & Lounge" };

const experiences = [
  { icon: Wine, title: "Rare Whiskey Vault", desc: "Over 200 labels including limited single malts" },
  { icon: Music, title: "Live Music", desc: "Jazz & acoustic sessions every evening" },
  { icon: Disc3, title: "DJ Nights", desc: "International DJs spinning Fri & Sat" },
  { icon: Clock, title: "Happy Hours", desc: "1+1 on signature cocktails · 5–8 PM" },
];

export default function BarPage() {
  return (
    <>
      <PageHero
        crumb="Bar & Lounge"
        title="The Velvet Sky Lounge"
        subtitle="An after-dark sanctuary of rare spirits, curated cocktails and live rhythm beneath the stars."
        image={ASSETS.pageHero.bar}
      />

      <section className="container-luxe py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((e, i) => (
            <Reveal key={e.title} delay={i}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-gold">
                <e.icon className="mb-4 size-7 text-gold" />
                <h3 className="font-display text-xl font-medium">{e.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{e.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-background-alt py-20">
        <div className="container-luxe">
          <SectionHeading eyebrow="The Bar Menu" title="Signature Pours" subtitle="Cocktails, mocktails, wines and rare reserves crafted by our master mixologists." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cocktails.map((c, i) => (
              <Reveal key={c.name} delay={i % 3}>
                <article className="group flex gap-5 rounded-2xl border border-border bg-card p-4 shadow-luxe">
                  <div className="relative size-24 shrink-0 overflow-hidden rounded-xl">
                    <Image src={c.image} alt={c.name} fill sizes="96px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h3 className="font-display text-xl font-medium">{c.name}</h3>
                    <p className="mt-1 text-sm text-muted">{c.desc}</p>
                    <p className="mt-2 font-display text-lg font-semibold text-gold-deep dark:text-gold">{formatINR(c.price)}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-luxe py-20">
        <div className="mx-auto max-w-2xl rounded-3xl border border-gold/25 bg-card p-8 shadow-luxe md:p-10">
          <SectionHeading eyebrow="Private Lounge" title="Reserve Your Booth" subtitle="Book a private lounge table for an unforgettable night out." />
          <div className="mt-8">
            <ReservationForm context="Lounge" />
          </div>
        </div>
      </section>
    </>
  );
}
