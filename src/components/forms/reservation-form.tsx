"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { CalendarDays, Clock, Users, User, Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Enter a valid phone number"),
  date: z.string().min(1, "Select a date"),
  time: z.string().min(1, "Select a time"),
  guests: z.string().min(1),
  requests: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function ReservationForm({ context = "Table" }: { context?: string }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { guests: "2" },
  });

  async function onSubmit(values: FormValues) {
    await new Promise((r) => setTimeout(r, 900));
    toast.success(`${context} reservation requested!`, {
      description: `${values.guests} guests on ${values.date} at ${values.time}. We'll confirm via SMS & WhatsApp.`,
    });
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" icon={<User className="size-4" />} error={errors.name?.message}>
          <input {...register("name")} placeholder="Your name" className="lux-input" />
        </Field>
        <Field label="Phone" icon={<Phone className="size-4" />} error={errors.phone?.message}>
          <input {...register("phone")} placeholder="+91 ..." className="lux-input" />
        </Field>
        <Field label="Date" icon={<CalendarDays className="size-4" />} error={errors.date?.message}>
          <input type="date" {...register("date")} className="lux-input" />
        </Field>
        <Field label="Time" icon={<Clock className="size-4" />} error={errors.time?.message}>
          <input type="time" {...register("time")} className="lux-input" />
        </Field>
        <Field label="Guests" icon={<Users className="size-4" />} error={errors.guests?.message}>
          <select {...register("guests")} className="lux-input">
            {["1", "2", "3", "4", "5", "6", "8", "10+"].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </Field>
        <Field label="Special Requests" icon={<MessageSquare className="size-4" />} error={errors.requests?.message}>
          <input {...register("requests")} placeholder="Window seat, celebration…" className="lux-input" />
        </Field>
      </div>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Reserving…" : `Reserve ${context}`}
      </Button>
    </form>
  );
}

function Field({
  label,
  icon,
  error,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted">
        <span className="text-gold">{icon}</span> {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-wine">{error}</span>}
    </label>
  );
}
