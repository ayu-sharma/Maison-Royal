import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { BRAND, navLinks } from "@/lib/data";

function SocialIcon({ name }: { name: "instagram" | "facebook" | "youtube" | "linkedin" }) {
  const paths: Record<string, string> = {
    instagram:
      "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm5.5-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
    facebook:
      "M22 12a10 10 0 1 0-11.5 9.9v-7H8v-2.9h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6v1.9h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z",
    youtube:
      "M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C4.7 19 12 19 12 19s7.3 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8C23 15.2 23 12 23 12zm-13 3V9l5 3-5 3z",
    linkedin:
      "M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5zM3 9h4v12H3V9zm6 0h3.8v1.7h.05c.53-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.05 1.4-2.05 2.8V21H9V9z",
  };
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}

const explore = navLinks.slice(1, 7);
const company = [
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Offers", href: "/offers" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: "/about" },
  { label: "FAQs", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0b0b0d] text-white/80">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />
      <div className="container-luxe relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <h3 className="font-display text-3xl">
              Maison <span className="text-gradient-gold">Royale</span>
            </h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              A sanctuary of timeless luxury — where every stay, celebration and
              gathering becomes an unforgettable memory.
            </p>
            <div className="mt-6 flex gap-3">
              {([
                { name: "instagram", href: BRAND.socials.instagram },
                { name: "facebook", href: BRAND.socials.facebook },
                { name: "youtube", href: BRAND.socials.youtube },
                { name: "linkedin", href: BRAND.socials.linkedin },
              ] as const).map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="grid size-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-gold hover:bg-gold/10 hover:text-gold"
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Explore" links={explore} />
          <FooterCol title="Company" links={company} />

          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-luxe text-gold-soft">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="size-4 shrink-0 text-gold" />
                <span className="text-white/60">{BRAND.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="size-4 shrink-0 text-gold" />
                <a href={`tel:${BRAND.phone}`} className="text-white/60 hover:text-gold">
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="size-4 shrink-0 text-gold" />
                <a href={`mailto:${BRAND.email}`} className="text-white/60 hover:text-gold">
                  {BRAND.email}
                </a>
              </li>
            </ul>
            <form className="mt-6">
              <label className="text-xs uppercase tracking-wider text-white/50">
                Newsletter
              </label>
              <div className="mt-2 flex overflow-hidden rounded-full border border-white/15">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-white/40"
                />
                <button
                  type="submit"
                  className="bg-gold-gradient px-5 text-xs font-semibold uppercase tracking-wider text-[#1b1714]"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="gold-divider my-10 opacity-40" />
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/contact" className="hover:text-gold">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-gold">Terms &amp; Conditions</Link>
            <Link href="/contact" className="hover:text-gold">Cancellation Policy</Link>
            <Link href="/contact" className="hover:text-gold">Cookie Consent</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="mb-5 text-xs font-semibold uppercase tracking-luxe text-gold-soft">
        {title}
      </h4>
      <ul className="space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-white/60 transition-colors hover:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
