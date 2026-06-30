import { Check, Crown } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { BudgetCalculator } from "@/components/events/budget-calculator";
import { packages } from "@/lib/data";
import { ASSETS } from "@/constants/assets";
import { EVENT_TYPES } from "@/constants/events";
import { formatINR } from "@/lib/utils";

export const metadata = { title: "Event Packages" };


export default function EventsPage() {
  return (
    <>
      <PageHero
        crumb="Events"
        title="Curated Event Packages"
        subtitle="Five tiers of celebration, each thoughtfully assembled to deliver flawless, unforgettable events."
        image={ASSETS.pageHero.events}
      />

      {/* Packages */}
      <section className="container-luxe py-20">
        <SectionHeading eyebrow="Choose Your Experience" title="Event Packages" subtitle="Transparent, all-inclusive pricing per plate — scale up or down with ease." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-5 xl:gap-4">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.tier} delay={i}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-6 shadow-luxe transition-all hover:-translate-y-1 ${
                  pkg.highlight ? "border-gold bg-gold/[0.06]" : "border-border bg-card"
                }`}
              >
                {pkg.highlight && (
                  <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-gold-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#1b1714]">
                    <Crown className="size-3" /> Most Popular
                  </span>
                )}
                <p className="text-xs font-semibold uppercase tracking-luxe text-gold-deep dark:text-gold-soft">{pkg.tier}</p>
                <h3 className="mt-1 font-display text-2xl font-medium">{pkg.name}</h3>
                <p className="mt-3">
                  <span className="font-display text-3xl font-semibold text-gold-deep dark:text-gold">{formatINR(pkg.price)}</span>
                  <span className="text-sm text-muted"> {pkg.unit}</span>
                </p>
                <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-muted">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button href="/weddings" variant={pkg.highlight ? "primary" : "outline"} className="w-full" size="sm">
                    Enquire Now
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Calculator */}
      <section className="bg-background-alt py-20">
        <div className="container-luxe">
          <SectionHeading eyebrow="Plan Your Budget" title="Estimate in Seconds" />
          <div className="mx-auto mt-12 max-w-3xl">
            <BudgetCalculator />
          </div>
        </div>
      </section>

      {/* Event types */}
      <section className="container-luxe py-20">
        <SectionHeading eyebrow="Versatile Venues" title="Every Occasion, Elevated" />
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {EVENT_TYPES.map((e) => (
            <span key={e} className="rounded-full border border-gold/30 bg-gold/5 px-5 py-2.5 text-sm font-medium">{e}</span>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/contact" size="lg">Talk to an Event Manager</Button>
        </div>
      </section>
    </>
  );
}
