import { MapPin, Phone, Mail, MessageCircle, Clock, Siren } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactForm } from "@/components/forms/contact-form";
import { BRAND } from "@/lib/data";
import { ASSETS } from "@/constants/assets";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  const cards = [
    { icon: MapPin, title: "Visit Us", lines: [BRAND.address] },
    { icon: Phone, title: "Call Us", lines: [BRAND.phone, BRAND.altPhone] },
    { icon: Mail, title: "Email", lines: [BRAND.email] },
    { icon: Clock, title: "Front Desk", lines: ["Open 24 / 7 · 365 days"] },
  ];

  return (
    <>
      <PageHero
        crumb="Contact"
        title="Get in Touch"
        subtitle="Our concierge team is available around the clock to assist with any request."
        image={ASSETS.pageHero.contact}
      />

      <section className="container-luxe py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div key={c.title} className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 grid size-12 place-items-center rounded-xl bg-gold/10 text-gold-deep dark:text-gold">
                <c.icon className="size-6" />
              </div>
              <h3 className="font-display text-lg">{c.title}</h3>
              {c.lines.map((l) => (
                <p key={l} className="mt-1 text-sm text-muted">{l}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Send a Message" title="We'd Love to Hear From You" />
            <div className="mt-8">
              <ContactForm />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-white">
                <MessageCircle className="size-4" /> WhatsApp Us
              </a>
              <a href={`tel:${BRAND.phone}`} className="flex items-center gap-2 rounded-full border border-wine/50 px-5 py-3 text-sm font-medium text-wine">
                <Siren className="size-4" /> Emergency · {BRAND.altPhone}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border shadow-luxe">
            <iframe
              title="Maison Royale location"
              src={BRAND.mapEmbed}
              className="size-full min-h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
