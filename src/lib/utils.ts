import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Luxury cubic-bezier easing (typed tuple for framer-motion). */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calcGST(amount: number, rate = 0.18) {
  const gst = Math.round(amount * rate);
  return { gst, total: amount + gst, rate };
}
