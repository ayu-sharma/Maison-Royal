import Image from "next/image";
import { Gem, CalendarHeart, Camera, Music4, Utensils, Hotel } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { WeddingForm } from "@/components/forms/wedding-form";
import { ASSETS } from "@/constants/assets";

export const metadata = { title: "Weddings" };

const services = [
  { icon: Gem, title: "Bespoke Décor", desc: "Designer mandaps, florals and themed installations" },
  { icon: Utensils, title: "Gourmet Catering", desc: "Live counters and multi-cuisine feasts" },
  { icon: Camera, title: "Cinematic Films", desc: "Photo, video and aerial drone coverage" },
  { icon: Music4, title: "Entertainment", desc: "Live bands, DJs and choreographed sangeet" },
  { icon: Hotel, title: "Guest Stays", desc: "Discounted room blocks for your guests" },
  { icon: CalendarHeart, title: "Dedicated Planner", desc: "A personal director for every ceremony" },
];

const timeline = [
  { step: "01", title: "Consultation", desc: "Share your vision with our wedding director." },
  { step: "02", title: "Design & Quote", desc: "Receive a bespoke proposal and instant estimate." },
  { step: "03", title: "Planning", desc: "We orchestrate every vendor and detail." },
  { step: "04", title: "The Big Day", desc: "Relax and celebrate — we handle everything." },
];

export default function WeddingsPage() {
  return (
    <>
      <PageHero
        crumb="Weddings"
        title="Where Forever Begins"
        subtitle="From intimate ceremonies to grand royal weddings, we craft celebrations as timeless as your love."
        image={ASSETS.pageHero.weddings}
      />

      {/* Services */}
      <section className="container-luxe py-20">
        <SectionHeading eyebrow="Complete Planning" title="Your Wedding, Effortless" subtitle="An all-inclusive experience where every detail is anticipated and perfected." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i % 3}>
              <div className="h-full rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-gold">
                <div className="mb-4 grid size-12 place-items-center rounded-xl bg-gold/10 text-gold-deep dark:text-gold">
                  <s.icon className="size-6" />
                </div>
                <h3 className="font-display text-xl font-medium">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="relative overflow-hidden py-24">
        <Image src={ASSETS.weddings.timeline} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/70" />
        <div className="container-luxe relative">
          <SectionHeading light eyebrow="The Journey" title="From Dream to Reality" />
          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {timeline.map((t, i) => (
              <Reveal key={t.step} delay={i}>
                <div className="text-white">
                  <span className="font-display text-5xl text-gold/60">{t.step}</span>
                  <h3 className="mt-3 font-display text-2xl">{t.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Booking form */}
      <section className="container-luxe py-20">
        <SectionHeading eyebrow="Plan With Us" title="Design Your Wedding" subtitle="Fill in the details below for an instant estimate and a complimentary consultation." />
        <div className="mt-12">
          <WeddingForm />
        </div>
      </section>
    </>
  );
}
