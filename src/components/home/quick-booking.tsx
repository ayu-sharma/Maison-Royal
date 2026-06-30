"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CalendarDays, Users, BedDouble, Search } from "lucide-react";

export function QuickBooking() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [type, setType] = useState("");

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.8 }}
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams({ checkIn, checkOut, guests, type });
        router.push(`/book?${params.toString()}`);
      }}
      className="glass mx-auto grid max-w-5xl grid-cols-2 gap-3 rounded-2xl p-4 md:grid-cols-[1fr_1fr_1fr_1fr_auto] md:gap-2 md:p-3"
    >
      <Field icon={<CalendarDays className="size-4 text-gold" />} label="Check In">
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="w-full bg-transparent text-sm outline-none"
        />
      </Field>
      <Field icon={<CalendarDays className="size-4 text-gold" />} label="Check Out">
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full bg-transparent text-sm outline-none"
        />
      </Field>
      <Field icon={<Users className="size-4 text-gold" />} label="Guests">
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full bg-transparent text-sm outline-none [&>option]:text-black"
        >
          {["1", "2", "3", "4", "5+"].map((g) => (
            <option key={g} value={g}>{g} Guests</option>
          ))}
        </select>
      </Field>
      <Field icon={<BedDouble className="size-4 text-gold" />} label="Room">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full bg-transparent text-sm outline-none [&>option]:text-black"
        >
          <option value="">Any Type</option>
          <option value="deluxe-room">Deluxe</option>
          <option value="premium-room">Premium</option>
          <option value="executive-room">Executive</option>
          <option value="presidential-suite">Presidential</option>
        </select>
      </Field>
      <button
        type="submit"
        className="col-span-2 flex h-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-6 py-3 text-sm font-semibold uppercase tracking-wider text-[#1b1714] transition-transform hover:scale-[1.02] md:col-span-1"
      >
        <Search className="size-4" /> Check
      </button>
    </motion.form>
  );
}

function Field({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-white">
      {icon}
      <span className="flex flex-col">
        <span className="text-[10px] uppercase tracking-wider text-white/60">{label}</span>
        {children}
      </span>
    </label>
  );
}
