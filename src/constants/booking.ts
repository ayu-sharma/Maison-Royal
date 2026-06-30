/** Constants for the room booking wizard (`components/booking/booking-wizard`). */

export const BOOKING_STEPS = ["Stay", "Guests & Extras", "Payment"] as const;

/** Coupon code → discount rate. */
export const BOOKING_COUPONS: Record<string, number> = {
  WEEKEND: 0.1,
  ROYALWED25: 0.25,
  HONEY26: 0.15,
  WELCOME: 0.08,
};

/** Add-on pricing (INR). */
export const BOOKING_EXTRAS = {
  extraBedPerNight: 1500,
  breakfastPerGuestPerNight: 750,
  airportPickup: 3500,
} as const;

export const BOOKING_PAYMENT_METHODS = [
  { id: "razorpay", label: "Razorpay · UPI, Cards, Net Banking, Wallets" },
  { id: "stripe", label: "Stripe · International Cards" },
  { id: "hotel", label: "Pay at Hotel · Partial advance" },
] as const;
