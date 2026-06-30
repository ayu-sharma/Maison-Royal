"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays, Users, BedDouble, Check, CreditCard, Plane,
  Coffee, Ticket, ShieldCheck, PartyPopper,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { rooms } from "@/lib/data";
import { formatINR, calcGST } from "@/lib/utils";
import {
  BOOKING_STEPS as steps,
  BOOKING_COUPONS as COUPONS,
  BOOKING_EXTRAS,
  BOOKING_PAYMENT_METHODS,
} from "@/constants/booking";

export function BookingWizard() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const [roomSlug, setRoomSlug] = useState(params.get("type") || rooms[1].slug);
  const [checkIn, setCheckIn] = useState(params.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(params.get("checkOut") || "");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [extraBed, setExtraBed] = useState(false);
  const [breakfast, setBreakfast] = useState(true);
  const [airport, setAirport] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [method, setMethod] = useState("razorpay");

  const room = rooms.find((r) => r.slug === roomSlug)!;

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 1;
    const d = (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000;
    return Math.max(1, Math.round(d) || 1);
  }, [checkIn, checkOut]);

  const pricing = useMemo(() => {
    const base = room.price * nights;
    const extras =
      (extraBed ? BOOKING_EXTRAS.extraBedPerNight * nights : 0) +
      (breakfast ? BOOKING_EXTRAS.breakfastPerGuestPerNight * (adults + children) * nights : 0) +
      (airport ? BOOKING_EXTRAS.airportPickup : 0);
    let subtotal = base + extras;
    const discountRate = appliedCoupon ? COUPONS[appliedCoupon] ?? 0 : 0;
    const discount = Math.round(subtotal * discountRate);
    subtotal -= discount;
    const { gst, total } = calcGST(subtotal);
    return { base, extras, discount, subtotal, gst, total };
  }, [room.price, nights, extraBed, breakfast, airport, adults, children, appliedCoupon]);

  function applyCoupon() {
    const code = coupon.trim().toUpperCase();
    if (COUPONS[code]) setAppliedCoupon(code);
    else setAppliedCoupon(null);
  }

  useEffect(() => {
    if (done) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [done]);

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-xl rounded-3xl border border-gold/30 bg-card p-10 text-center shadow-luxe"
      >
        <div className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-gold-gradient text-[#1b1714]">
          <PartyPopper className="size-10" />
        </div>
        <h2 className="font-display text-4xl">Booking Confirmed!</h2>
        <p className="mt-3 text-muted">
          Your reservation at <strong>{room.name}</strong> is confirmed. A confirmation
          has been sent via Email, SMS &amp; WhatsApp along with your GST invoice.
        </p>
        <div className="mt-6 rounded-2xl bg-background-alt p-5 text-left text-sm">
          <Row label="Booking ID" value={bookingId} />
          <Row label="Room" value={room.name} />
          <Row label="Nights" value={`${nights}`} />
          <Row label="Amount Paid" value={formatINR(pricing.total)} />
        </div>
        <div className="mt-7 flex justify-center gap-3">
          <Button href="/rooms" variant="outline">Browse More Rooms</Button>
          <Button href="/">Back Home</Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
      <div>
        {/* Stepper */}
        <div className="mb-8 flex items-center">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center last:flex-none">
              <div className="flex items-center gap-2.5">
                <span className={`grid size-9 place-items-center rounded-full text-sm font-semibold transition-colors ${
                  i <= step ? "bg-gold-gradient text-[#1b1714]" : "border border-border text-muted"
                }`}>
                  {i < step ? <Check className="size-4" /> : i + 1}
                </span>
                <span className={`hidden text-sm sm:block ${i <= step ? "text-foreground" : "text-muted"}`}>{s}</span>
              </div>
              {i < steps.length - 1 && <span className={`mx-3 h-px flex-1 ${i < step ? "bg-gold" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl border border-border bg-card p-6 shadow-luxe md:p-8"
          >
            {step === 0 && (
              <div className="space-y-5">
                <h3 className="font-display text-2xl">Select Your Stay</h3>
                <label className="block">
                  <span className="mb-1.5 flex items-center gap-2 text-xs uppercase tracking-wider text-muted"><BedDouble className="size-4 text-gold" /> Room Type</span>
                  <select value={roomSlug} onChange={(e) => setRoomSlug(e.target.value)} className="lux-input">
                    {rooms.map((r) => <option key={r.slug} value={r.slug}>{r.name} — {formatINR(r.price)}/night</option>)}
                  </select>
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 flex items-center gap-2 text-xs uppercase tracking-wider text-muted"><CalendarDays className="size-4 text-gold" /> Check-in</span>
                    <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="lux-input" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 flex items-center gap-2 text-xs uppercase tracking-wider text-muted"><CalendarDays className="size-4 text-gold" /> Check-out</span>
                    <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="lux-input" />
                  </label>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <h3 className="font-display text-2xl">Guests &amp; Extras</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Counter label="Adults" value={adults} setValue={setAdults} min={1} />
                  <Counter label="Children" value={children} setValue={setChildren} min={0} />
                </div>
                <div className="space-y-3">
                  <Toggle icon={BedDouble} label="Extra Bed" sub="+ ₹1,500 / night" checked={extraBed} onChange={setExtraBed} />
                  <Toggle icon={Coffee} label="Breakfast" sub="+ ₹750 / guest / night" checked={breakfast} onChange={setBreakfast} />
                  <Toggle icon={Plane} label="Airport Pickup" sub="+ ₹3,500 one-time" checked={airport} onChange={setAirport} />
                </div>
                <div>
                  <span className="mb-1.5 flex items-center gap-2 text-xs uppercase tracking-wider text-muted"><Ticket className="size-4 text-gold" /> Coupon Code</span>
                  <div className="flex gap-2">
                    <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="WEEKEND, ROYALWED25…" className="lux-input" />
                    <Button type="button" variant="outline" onClick={applyCoupon}>Apply</Button>
                  </div>
                  {appliedCoupon && <p className="mt-2 text-xs text-emerald">Coupon {appliedCoupon} applied!</p>}
                  {coupon && !appliedCoupon && <p className="mt-2 text-xs text-wine">Invalid coupon code.</p>}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h3 className="font-display text-2xl">Payment</h3>
                <div className="space-y-3">
                  {BOOKING_PAYMENT_METHODS.map((m) => (
                    <label key={m.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${method === m.id ? "border-gold bg-gold/5" : "border-border"}`}>
                      <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} className="size-4 accent-[var(--gold)]" />
                      <CreditCard className="size-5 text-gold" />
                      <span className="text-sm">{m.label}</span>
                    </label>
                  ))}
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-background-alt p-4 text-xs text-muted">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold" />
                  Payments are secured with 256-bit encryption. A GST invoice is generated automatically on confirmation.
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-between gap-3">
              {step > 0 ? (
                <Button type="button" variant="ghost" onClick={() => setStep((s) => s - 1)}>Back</Button>
              ) : <span />}
              {step < steps.length - 1 ? (
                <Button type="button" onClick={() => setStep((s) => s + 1)}>Continue</Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => {
                    setBookingId(`MR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`);
                    setDone(true);
                  }}
                >
                  Pay {formatINR(pricing.total)}
                </Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="overflow-hidden rounded-3xl border border-gold/25 bg-card shadow-luxe">
          <div className="relative h-32">
            <Image src={room.images[0]} alt={room.name} fill sizes="33vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <p className="absolute bottom-3 left-4 font-display text-xl text-white">{room.name}</p>
          </div>
          <div className="space-y-2.5 p-6 text-sm">
            <Row label={`${formatINR(room.price)} × ${nights} night${nights > 1 ? "s" : ""}`} value={formatINR(pricing.base)} />
            {pricing.extras > 0 && <Row label="Extras" value={formatINR(pricing.extras)} />}
            {pricing.discount > 0 && <Row label="Discount" value={`- ${formatINR(pricing.discount)}`} accent />}
            <div className="gold-divider my-2" />
            <Row label="Subtotal" value={formatINR(pricing.subtotal)} />
            <Row label="GST (18%)" value={formatINR(pricing.gst)} muted />
            <div className="gold-divider my-2" />
            <div className="flex items-center justify-between">
              <span className="font-display text-lg">Total</span>
              <span className="font-display text-2xl font-semibold text-gold-deep dark:text-gold">{formatINR(pricing.total)}</span>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-muted">
              <Users className="size-3.5 text-gold" /> {adults} Adults{children > 0 ? `, ${children} Children` : ""}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Row({ label, value, muted, accent }: { label: string; value: string; muted?: boolean; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={muted ? "text-muted" : ""}>{label}</span>
      <span className={accent ? "font-medium text-emerald" : muted ? "text-muted" : "font-medium"}>{value}</span>
    </div>
  );
}

function Counter({ label, value, setValue, min }: { label: string; value: number; setValue: (n: number) => void; min: number }) {
  return (
    <div>
      <span className="mb-1.5 block text-xs uppercase tracking-wider text-muted">{label}</span>
      <div className="flex items-center justify-between rounded-xl border border-border bg-input px-4 py-2">
        <button type="button" onClick={() => setValue(Math.max(min, value - 1))} className="grid size-7 place-items-center rounded-full border border-border text-lg leading-none hover:border-gold">−</button>
        <span className="font-medium">{value}</span>
        <button type="button" onClick={() => setValue(value + 1)} className="grid size-7 place-items-center rounded-full border border-border text-lg leading-none hover:border-gold">+</button>
      </div>
    </div>
  );
}

function Toggle({ icon: Icon, label, sub, checked, onChange }: { icon: React.ElementType; label: string; sub: string; checked: boolean; onChange: (b: boolean) => void }) {
  return (
    <label className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-colors ${checked ? "border-gold bg-gold/5" : "border-border"}`}>
      <span className="flex items-center gap-3">
        <Icon className="size-5 text-gold" />
        <span>
          <span className="block text-sm font-medium">{label}</span>
          <span className="block text-xs text-muted">{sub}</span>
        </span>
      </span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-[var(--gold)]" />
    </label>
  );
}
