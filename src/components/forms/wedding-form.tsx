"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatINR, calcGST } from "@/lib/utils";
import {
  WEDDING_THEME_PRICES as themePrices,
  WEDDING_CATERING_PRICES as cateringPrices,
  WEDDING_ADDONS,
} from "@/constants/wedding";

const schema = z.object({
  bride: z.string().min(2, "Required"),
  groom: z.string().min(2, "Required"),
  date: z.string().min(1, "Select a date"),
  guests: z.coerce.number().min(20, "Minimum 20 guests"),
  theme: z.string().min(1),
  catering: z.string().min(1),
  photography: z.boolean().optional(),
  music: z.boolean().optional(),
  accommodation: z.coerce.number().min(0).optional(),
  requirements: z.string().optional(),
});

type FormInput = z.input<typeof schema>;
type FormValues = z.output<typeof schema>;

export function WeddingForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { guests: 300, theme: "Classic Floral", catering: "Multi-Cuisine", accommodation: 10 },
  });

  // eslint-disable-next-line react-hooks/incompatible-library -- watch() drives live quote intentionally
  const v = watch();
  const quote = useMemo(() => {
    const guests = Number(v.guests) || 0;
    const perPlate = (themePrices[v.theme] ?? 0) + (cateringPrices[v.catering] ?? 0);
    let subtotal = guests * perPlate;
    if (v.photography) subtotal += WEDDING_ADDONS.photography;
    if (v.music) subtotal += WEDDING_ADDONS.music;
    subtotal += (Number(v.accommodation) || 0) * WEDDING_ADDONS.roomStayPerNight;
    const { gst, total } = calcGST(subtotal);
    return { subtotal, gst, total, perPlate };
  }, [v.guests, v.theme, v.catering, v.photography, v.music, v.accommodation]);

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 900));
    toast.success("Wedding enquiry sent!", {
      description: `Estimated quote ${formatINR(quote.total)}. Our wedding planner will call you within 24 hours.`,
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Bride's Name" error={errors.bride?.message}>
            <input {...register("bride")} placeholder="Bride" className="lux-input" />
          </Field>
          <Field label="Groom's Name" error={errors.groom?.message}>
            <input {...register("groom")} placeholder="Groom" className="lux-input" />
          </Field>
          <Field label="Wedding Date" error={errors.date?.message}>
            <input type="date" {...register("date")} className="lux-input" />
          </Field>
          <Field label="Guest Count" error={errors.guests?.message}>
            <input type="number" {...register("guests")} className="lux-input" />
          </Field>
          <Field label="Decoration Theme" error={errors.theme?.message}>
            <select {...register("theme")} className="lux-input">
              {Object.keys(themePrices).map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Catering Preference" error={errors.catering?.message}>
            <select {...register("catering")} className="lux-input">
              {Object.keys(cateringPrices).map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Room Stays Needed">
            <input type="number" {...register("accommodation")} className="lux-input" />
          </Field>
          <div className="flex items-end gap-5 pb-1">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" {...register("photography")} className="size-4 accent-[var(--gold)]" /> Photography</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" {...register("music")} className="size-4 accent-[var(--gold)]" /> Music / DJ</label>
          </div>
        </div>
        <Field label="Special Requirements">
          <textarea {...register("requirements")} rows={3} placeholder="Tell us about your dream wedding…" className="lux-input resize-none" />
        </Field>
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Get Quotation & Book Consultation"}
        </Button>
      </form>

      {/* Live quote */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="overflow-hidden rounded-3xl border border-gold/30 bg-card shadow-luxe">
          <div className="flex items-center gap-2 bg-gold-gradient px-6 py-4 text-[#1b1714]">
            <Sparkles className="size-5" />
            <p className="font-display text-xl">Instant Quotation</p>
          </div>
          <div className="space-y-3 p-6 text-sm">
            <Row label="Per plate" value={formatINR(quote.perPlate)} />
            <Row label={`Catering · ${v.guests || 0} guests`} value={formatINR((Number(v.guests) || 0) * quote.perPlate)} />
            {v.photography && <Row label="Photography & Film" value={formatINR(WEDDING_ADDONS.photography)} />}
            {v.music && <Row label="Music / DJ" value={formatINR(WEDDING_ADDONS.music)} />}
            {Number(v.accommodation) > 0 && <Row label={`Room stays · ${v.accommodation}`} value={formatINR((Number(v.accommodation) || 0) * WEDDING_ADDONS.roomStayPerNight)} />}
            <div className="gold-divider my-3" />
            <Row label="Subtotal" value={formatINR(quote.subtotal)} />
            <Row label="GST (18%)" value={formatINR(quote.gst)} muted />
            <div className="gold-divider my-3" />
            <div className="flex items-center justify-between">
              <span className="font-display text-lg">Estimated Total</span>
              <span className="font-display text-2xl font-semibold text-gold-deep dark:text-gold">{formatINR(quote.total)}</span>
            </div>
            <p className="flex items-center gap-1.5 pt-2 text-xs text-muted">
              <Heart className="size-3.5 text-gold" /> Indicative estimate · final quote on consultation
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Row({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={muted ? "text-muted" : ""}>{label}</span>
      <span className={muted ? "text-muted" : "font-medium"}>{value}</span>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-wine">{error}</span>}
    </label>
  );
}
