import Image from "next/image";
import { Tag, Copy } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { offers } from "@/lib/data";
import { ASSETS } from "@/constants/assets";

export const metadata = { title: "Offers" };

export default function OffersPage() {
  return (
    <>
      <PageHero
        crumb="Offers"
        title="Exclusive Offers"
        subtitle="Seasonal escapes, celebration savings and curated privileges — for a limited time."
        image={ASSETS.pageHero.offers}
      />

      <section className="container-luxe py-20">
        <SectionHeading eyebrow="Limited-Time" title="Current Promotions" />
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((o, i) => (
            <Reveal key={o.title} delay={i % 3}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-luxe">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={o.image} alt={o.title} fill sizes="33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-gold-gradient px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1b1714]">
                    <Tag className="size-3" /> {o.tag}
                  </span>
                  <p className="absolute bottom-4 left-4 font-display text-2xl text-white">{o.discount}</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-medium">{o.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{o.desc}</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 rounded-lg border border-dashed border-gold/50 bg-gold/5 px-3 py-2 font-mono text-sm text-gold-deep dark:text-gold">
                      {o.code} <Copy className="size-3.5" />
                    </span>
                    <Button href="/book" size="sm">Claim</Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
