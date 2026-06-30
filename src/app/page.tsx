import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, MapPin } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { RoomCard } from "@/components/cards/room-card";
import { ExperienceSection } from "@/components/shared/experience-section";
import { AmenitiesGrid } from "@/components/shared/amenities-grid";
import { Testimonials } from "@/components/home/testimonials";
import { AwardsMarquee } from "@/components/home/awards-marquee";
import { Button } from "@/components/ui/button";
import { rooms, gallery, offers, BRAND } from "@/lib/data";
import { ASSETS } from "@/constants/assets";
import { formatINR } from "@/lib/utils";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Awards */}
      <section className="border-y border-border bg-background-alt py-8">
        <AwardsMarquee />
      </section>

      {/* Featured Rooms */}
      <section className="container-luxe py-24">
        <SectionHeading
          eyebrow="Stay in Splendour"
          title="Featured Rooms & Suites"
          subtitle="Each residence is a private retreat, appointed with bespoke furnishings and five-star comforts."
        />
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {rooms.slice(0, 3).map((room, i) => (
            <RoomCard key={room.slug} room={room} index={i} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/rooms" variant="outline" size="lg">
            View All Rooms <ArrowRight className="size-4" />
          </Button>
        </div>
      </section>

      {/* Restaurant */}
      <section className="container-luxe py-12">
        <ExperienceSection
          eyebrow="Culinary Artistry"
          title="A Symphony of Flavours"
          description="From sunrise breakfasts to candlelit degustations, our award-winning kitchens craft journeys for the senses, led by globally celebrated chefs."
          image={ASSETS.home.restaurant}
          bullets={["Michelin-style Dining", "Chef's Tasting Menu", "Private Dining", "Sommelier Service"]}
          href="/restaurant"
          cta="Reserve a Table"
        />
      </section>

      {/* Banquet */}
      <section className="container-luxe py-12">
        <ExperienceSection
          reverse
          eyebrow="The Grand Maison Ballroom"
          title="Banquets of Unrivalled Grandeur"
          description="A pillarless ballroom crowned with crystal chandeliers, hosting up to 1,200 guests across weddings, galas and conferences with flawless precision."
          image={ASSETS.home.banquet}
          bullets={["1,200 Guest Capacity", "360° Virtual Tour", "Bespoke Décor", "Valet & Parking"]}
          href="/banquet"
          cta="Explore Banquet"
        />
      </section>

      {/* Wedding showcase */}
      <section className="relative my-12 overflow-hidden py-28">
        <Image
          src={ASSETS.home.weddingShowcase}
          alt="Wedding at Maison Royale"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="container-luxe relative text-center">
          <SectionHeading
            light
            eyebrow="Weddings & Celebrations"
            title="Where Forever Begins"
            subtitle="From intimate ceremonies to grand royal weddings, our dedicated planners orchestrate every detail to perfection."
          />
          <Reveal delay={3}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/weddings" size="lg">Plan Your Wedding</Button>
              <Button href="/events" size="lg" variant="light">Event Packages</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bar & Lounge */}
      <section className="container-luxe py-12">
        <ExperienceSection
          eyebrow="Bar & Lounge"
          title="Spirits, Soul & Sundowners"
          description="A rooftop sky-bar of curated cocktails, rare reserves and live music — the city's most coveted address after dark."
          image={ASSETS.home.bar}
          bullets={["Signature Cocktails", "Rare Whiskey Vault", "Live Music & DJ", "Private Lounge"]}
          href="/bar"
          cta="Discover the Lounge"
        />
      </section>

      {/* Amenities */}
      <section className="container-luxe py-24">
        <SectionHeading
          eyebrow="World-Class Facilities"
          title="Every Comfort, Anticipated"
          subtitle="An exhaustive suite of amenities designed around your every need and indulgence."
        />
        <div className="mt-14">
          <AmenitiesGrid />
        </div>
      </section>

      {/* Offers preview */}
      <section className="bg-background-alt py-24">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Limited-Time"
            title="Exclusive Offers"
            subtitle="Curated privileges and seasonal escapes, available for a limited time."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {offers.slice(0, 3).map((o, i) => (
              <Reveal key={o.title} delay={i}>
                <Link href="/offers" className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-luxe">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={o.image} alt={o.title} fill sizes="33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-gold-gradient px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1b1714]">{o.tag}</span>
                    <p className="absolute bottom-4 left-4 font-display text-2xl text-white">{o.discount}</p>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-medium">{o.title}</h3>
                    <p className="mt-2 text-sm text-muted">{o.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/offers" variant="outline" size="lg">All Offers <ArrowRight className="size-4" /></Button>
          </div>
        </div>
      </section>

      {/* Testimonials + Google reviews */}
      <section className="container-luxe py-24">
        <SectionHeading
          eyebrow="Guest Stories"
          title="Cherished by Our Guests"
        />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-3 rounded-full border border-border bg-card px-5 py-2.5">
            <span className="font-display text-3xl font-semibold text-gold-deep dark:text-gold">4.9</span>
            <div>
              <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-gold text-gold" />)}</div>
              <p className="text-xs text-muted">2,400+ Google Reviews</p>
            </div>
          </div>
        </div>
        <Testimonials />
      </section>

      {/* Gallery preview */}
      <section className="container-luxe py-12 pb-24">
        <SectionHeading eyebrow="Moments in Frame" title="A Glimpse of Maison Royale" />
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {gallery.slice(0, 8).map((g, i) => (
            <Reveal key={i} delay={i % 4}>
              <Link href="/gallery" className={`group relative block overflow-hidden rounded-xl ${i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}>
                <Image src={g.src} alt={g.cat} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/30" />
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/gallery" variant="outline" size="lg">Open Gallery <ArrowRight className="size-4" /></Button>
        </div>
      </section>

      {/* Map + CTA */}
      <section className="relative">
        <div className="grid lg:grid-cols-2">
          <div className="flex items-center bg-[#0b0b0d] px-6 py-20 text-white md:px-16">
            <div className="max-w-md">
              <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-luxe text-gold-soft">
                <span className="h-px w-8 bg-gold" /> Visit Us
              </div>
              <h2 className="font-display text-4xl font-medium md:text-5xl">Find Your Way to Royalty</h2>
              <p className="mt-5 flex items-start gap-3 text-white/70">
                <MapPin className="mt-1 size-5 shrink-0 text-gold" /> {BRAND.address}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact" size="lg">Contact Us</Button>
                <Button href="/book" size="lg" variant="light">Book a Stay · {formatINR(8500)}+</Button>
              </div>
            </div>
          </div>
          <div className="min-h-[360px] lg:min-h-full">
            <iframe
              title="Maison Royale location"
              src={BRAND.mapEmbed}
              className="size-full min-h-[360px] grayscale-[0.3]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
