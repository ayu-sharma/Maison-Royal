# Maison Royale — Luxury Hotel, Banquet & Events Platform

A premium, production-grade hospitality website for a five-star hotel, banquet hall, wedding venue, restaurant, bar & lounge, and events business. Built with a cinematic, glassmorphic luxury design language inspired by brands like Taj, Oberoi, The Leela, Four Seasons and Ritz-Carlton.

## Tech Stack

- **Next.js 16** (App Router, Server Components, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — custom luxury design system (golden accents, dark/light themes)
- **Framer Motion** — page transitions, scroll reveals, micro-interactions
- **React Hook Form + Zod** — type-safe forms & validation
- **next-themes** — dark/light theme support
- **lucide-react** — iconography
- **sonner** — toast notifications
- SEO (metadata, sitemap, robots), **PWA** manifest, WCAG-minded accessibility, mobile-first

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in your keys
npm run dev                  # http://localhost:3000
```

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```

## Project Structure

```
src/
├─ app/                      # routes (App Router)
│  ├─ page.tsx               # cinematic homepage
│  ├─ rooms/                 # listing + [slug] detail (gallery, tabs, availability)
│  ├─ restaurant/            # chef intro, filterable menu, table reservation
│  ├─ bar/                   # lounge experiences, bar menu, booth booking
│  ├─ banquet/               # venues, 360°/drone, occasions
│  ├─ weddings/              # planning form + live instant quotation
│  ├─ events/                # Silver→Luxury packages + budget calculator
│  ├─ gallery/               # filterable masonry + lightbox
│  ├─ offers/  about/  contact/  amenities/
│  ├─ book/                  # 3-step booking wizard (extras, coupons, GST, payment)
│  ├─ manifest.ts  sitemap.ts  robots.ts  loading.tsx  not-found.tsx
├─ components/
│  ├─ layout/                # navbar, footer, floating actions (concierge/WhatsApp)
│  ├─ home/                  # hero, quick-booking, testimonials, awards marquee
│  ├─ shared/                # page-hero, section-heading, reveal, experience-section, amenities
│  ├─ cards/  rooms/  events/  booking/  forms/  ui/  providers/
├─ lib/
│  ├─ data.ts                # mock data (rooms, menu, packages, gallery, offers…)
│  └─ utils.ts               # cn(), formatINR(), calcGST(), easing
```

## Implemented Experience

- Sticky animated navigation (transparent → solid on scroll), animated mobile drawer, theme toggle
- Full-screen cinematic hero with animated headline + inline quick-booking widget
- Featured rooms, restaurant, banquet, wedding, bar showcases with scroll-triggered reveals
- Amenities grid, exclusive offers, testimonials carousel, awards marquee, Google-review badge, gallery preview, interactive map
- Room detail: image gallery, 360°/video-tour badges, tabbed overview/amenities/policies/reviews, live availability calendar, similar rooms
- 3-step booking wizard with extras, coupon engine, **18% GST** calculation, multiple payment methods, animated confirmation
- Wedding planner with **live instant quotation**; events page with package tiers + **AI budget calculator**
- Filterable restaurant menu (category + veg/non-veg) and bar menu; reservation forms with validation
- Filterable masonry gallery with full-screen lightbox
- AI concierge chat widget + WhatsApp floating action

## Integrations (scaffolded)

Backend integrations are wired through environment variables in `.env.example` and ready to connect:

- **Supabase** — Database, Auth, Storage
- **Stripe** & **Razorpay** — payments (UPI, cards, net banking, wallets)
- **Google Maps**, **Cloudinary**, Email/SMS/WhatsApp notifications, **OpenAI** for AI features

Forms currently simulate submission (toast confirmations) so the UI is fully demoable without keys. Replace the mock data in `src/lib/data.ts` and the simulated handlers with real Supabase queries and payment server actions to go live.

## Notes

- Imagery uses Unsplash via `next/image` (configured in `next.config.ts`). Swap for Cloudinary-hosted assets in production.
- Built mobile-first and accessible; both dark (default) and light themes are supported.
