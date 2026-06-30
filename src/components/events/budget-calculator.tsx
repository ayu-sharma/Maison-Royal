"use client";

import { useState, useMemo } from "react";
import { Calculator, Sparkles } from "lucide-react";
import { packages } from "@/lib/data";
import { formatINR, calcGST } from "@/lib/utils";

export function BudgetCalculator() {
  const [tier, setTier] = useState(packages[2].tier);
  const [guests, setGuests] = useState(300);

  const result = useMemo(() => {
    const pkg = packages.find((p) => p.tier === tier)!;
    const subtotal = pkg.price * guests;
    const { gst, total } = calcGST(subtotal);
    return { pkg, subtotal, gst, total };
  }, [tier, guests]);

  return (
    <div className="rounded-3xl border border-gold/30 bg-card shadow-luxe">
      <div className="flex items-center gap-2 bg-gold-gradient px-6 py-4 text-[#1b1714]">
        <Calculator className="size-5" />
        <p className="font-display text-xl">AI Event Budget Calculator</p>
      </div>
      <div className="grid gap-6 p-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted">Package</label>
            <div className="grid grid-cols-2 gap-2">
              {packages.map((p) => (
                <button
                  key={p.tier}
                  onClick={() => setTier(p.tier)}
                  className={`rounded-xl border px-3 py-2 text-sm transition-all ${
                    tier === p.tier ? "border-gold bg-gold/10 text-gold-deep dark:text-gold" : "border-border text-muted hover:border-gold/40"
                  }`}
                >
                  {p.tier}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-2 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-muted">
              Guests <span className="text-gold-deep dark:text-gold">{guests}</span>
            </label>
            <input
              type="range"
              min={50}
              max={1200}
              step={10}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full accent-[var(--gold)]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-muted">
              <span>50</span><span>1200</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-background-alt p-5">
          <p className="text-xs uppercase tracking-wider text-muted">{result.pkg.name}</p>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><span>Per plate</span><span className="font-medium">{formatINR(result.pkg.price)}</span></div>
            <div className="flex justify-between"><span>{guests} guests</span><span className="font-medium">{formatINR(result.subtotal)}</span></div>
            <div className="flex justify-between text-muted"><span>GST (18%)</span><span>{formatINR(result.gst)}</span></div>
            <div className="gold-divider my-2" />
            <div className="flex items-center justify-between">
              <span className="font-display text-lg">Total</span>
              <span className="font-display text-2xl font-semibold text-gold-deep dark:text-gold">{formatINR(result.total)}</span>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
            <Sparkles className="size-3.5 text-gold" /> AI-estimated · customise on enquiry
          </p>
        </div>
      </div>
    </div>
  );
}
