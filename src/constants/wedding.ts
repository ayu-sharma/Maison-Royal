/** Constants for the wedding planner form (`components/forms/wedding-form`). */

/** Decoration theme → per-plate price (INR). */
export const WEDDING_THEME_PRICES: Record<string, number> = {
  "Classic Floral": 1800,
  "Royal Rajasthani": 2600,
  "Modern Minimal": 1500,
  "Garden Fairytale": 2200,
  "Bollywood Glam": 3000,
};

/** Catering preference → per-plate price (INR). */
export const WEDDING_CATERING_PRICES: Record<string, number> = {
  "Pure Veg": 1200,
  "Multi-Cuisine": 1800,
  "Gourmet Live": 2600,
};

/** Optional add-on pricing (INR). */
export const WEDDING_ADDONS = {
  photography: 150000,
  music: 90000,
  roomStayPerNight: 8500,
} as const;
