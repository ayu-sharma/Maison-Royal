import Image from "next/image";
import { Compass, Plane, Users, Sparkles, Lightbulb, UtensilsCrossed, Car, PartyPopper } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { banquetSpaces } from "@/lib/data";
import { ASSETS } from "@/constants/assets";

export const metadata = { title: "Banquet Hall" };

const features = [
  { icon: Sparkles, label: "Bespoke Décor Themes" },
  { icon: Lightbulb, label: "Architectural Lighting" },
  { icon: UtensilsCrossed, label: "Live Dining Setup" },
  { icon: Car, label: "Valet Parking · 500 Cars" },
];

const suitableFor = ["Weddings", "Receptions", "Engagements", "Birthday Parties", "Corporate Events", "Conferences", "Seminars", "Anniversaries"];

export default function BanquetPage() {
  return (
    <>
      <PageHero
        crumb="Banquet Hall"
        title="Banquets of Grandeur"
        subtitle="Pillarless ballrooms, landscaped pavilions and conference halls — engineered for celebrations without limits."
        image={ASSETS.pageHero.banquet}
      />

      {/* Spaces */}
      <section className="container-luxe py-20">
        <SectionHeading eyebrow="Our Venues" title="Three Distinct Spaces" subtitle="Each venue is a canvas, transformed to bring your vision to life." />
        <div className="mt-14 space-y-10">
          {banquetSpaces.map((space, i) => (
            <Reveal key={space.name}>
              <div className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative aspect-[16/11] overflow-hidden rounded-3xl shadow-luxe">
                  <Image src={space.image} alt={space.name} fill sizes="50vw" className="object-cover" />
                  <div className="absolute right-4 top-4 flex gap-2">
                    <span className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur-md"><Compass className="size-3.5 text-gold" /> 360° Tour</span>
                    <span className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur-md"><Plane className="size-3.5 text-gold" /> Drone</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-3xl font-medium md:text-4xl">{space.name}</h3>
                  <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1.5"><Users className="size-4 text-gold" /> {space.capacity}</span>
                    <span className="flex items-center gap-1.5"><Sparkles className="size-4 text-gold" /> {space.area}</span>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-muted">{space.desc}</p>
                  <div className="mt-6 flex gap-3">
                    <Button href="/events" variant="primary">View Packages</Button>
                    <Button href="/contact" variant="outline">Request a Tour</Button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-background-alt py-20">
        <div className="container-luxe">
          <SectionHeading eyebrow="Turnkey Service" title="Everything, Handled" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <Reveal key={f.label} delay={i}>
                <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center">
                  <div className="mb-4 grid size-14 place-items-center rounded-2xl bg-gold/10 text-gold-deep dark:text-gold">
                    <f.icon className="size-7" />
                  </div>
                  <p className="font-display text-lg">{f.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Suitable for */}
      <section className="container-luxe py-20">
        <SectionHeading eyebrow="Occasions" title="Perfect for Every Celebration" />
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {suitableFor.map((s) => (
            <span key={s} className="flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-5 py-2.5 text-sm font-medium">
              <PartyPopper className="size-4 text-gold" /> {s}
            </span>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/weddings" size="lg">Plan Your Event</Button>
        </div>
      </section>
    </>
  );
}
