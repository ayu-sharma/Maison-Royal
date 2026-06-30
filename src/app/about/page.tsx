import Image from "next/image";
import { Target, Eye, Award } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { awards } from "@/lib/data";
import { ASSETS } from "@/constants/assets";

export const metadata = { title: "About" };

const timeline = [
  { year: "1962", title: "A Royal Vision", desc: "Maison Royale opens its doors as the city's first grand hotel." },
  { year: "1988", title: "The Grand Ballroom", desc: "Our iconic pillarless ballroom hosts its first royal wedding." },
  { year: "2004", title: "Culinary Renaissance", desc: "The Gilded Table earns international acclaim." },
  { year: "2019", title: "Modern Luxury", desc: "A landmark renovation blends heritage with contemporary design." },
  { year: "2025", title: "World Luxury Award", desc: "Recognised among the world's finest hospitality destinations." },
];

const team = [
  { name: "Vikram Rathore", role: "Managing Director", img: ASSETS.team.vikramRathore },
  { name: "Ananya Desai", role: "General Manager", img: ASSETS.team.ananyaDesai },
  { name: "Arnaud Leclerc", role: "Executive Chef", img: ASSETS.team.arnaudLeclerc },
  { name: "Rhea Kapoor", role: "Events Director", img: ASSETS.team.rheaKapoor },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        title="Our Story"
        subtitle="Six decades of crafting extraordinary moments and timeless luxury."
        image={ASSETS.pageHero.about}
      />

      {/* Story */}
      <section className="container-luxe py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-luxe">
              <Image src={ASSETS.about.heritage} alt="Heritage of Maison Royale" fill sizes="50vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow="Since 1962" title="A Legacy of Refined Hospitality" subtitle="Born from a singular vision — to create a sanctuary where heritage and modern luxury coexist in perfect harmony. For over sixty years, we have welcomed dignitaries, dreamers and families, each becoming part of our living story." />
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="rounded-2xl border border-border bg-card p-8">
              <Eye className="mb-4 size-8 text-gold" />
              <h3 className="font-display text-2xl">Our Vision</h3>
              <p className="mt-3 text-muted">To be the most cherished name in luxury hospitality, where every guest feels like royalty and every celebration becomes legend.</p>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="rounded-2xl border border-border bg-card p-8">
              <Target className="mb-4 size-8 text-gold" />
              <h3 className="font-display text-2xl">Our Mission</h3>
              <p className="mt-3 text-muted">To craft impeccable, personalised experiences through artful design, culinary excellence and heartfelt service — exceeding expectations at every turn.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-background-alt py-20">
        <div className="container-luxe">
          <SectionHeading eyebrow="Our Journey" title="Milestones of Excellence" />
          <div className="mt-14 space-y-8">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i % 3}>
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <span className="font-display text-2xl font-semibold text-gold-deep dark:text-gold">{t.year}</span>
                    {i < timeline.length - 1 && <span className="mt-2 h-full w-px flex-1 bg-gold/30" />}
                  </div>
                  <div className="pb-2">
                    <h3 className="font-display text-2xl">{t.title}</h3>
                    <p className="mt-1 text-muted">{t.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="container-luxe py-20">
        <SectionHeading eyebrow="Recognition" title="Awards & Certifications" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i % 5}>
              <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-card p-6 text-center">
                <Award className="mb-3 size-8 text-gold" />
                <p className="font-display text-lg leading-tight">{a.title}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted">{a.year}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-background-alt py-20">
        <div className="container-luxe">
          <SectionHeading eyebrow="The People" title="Leadership Team" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i % 4}>
                <div className="group overflow-hidden rounded-2xl border border-border bg-card shadow-luxe">
                  <div className="relative aspect-square overflow-hidden">
                    <Image src={m.img} alt={m.name} fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-display text-xl">{m.name}</h3>
                    <p className="text-sm text-gold-deep dark:text-gold-soft">{m.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
