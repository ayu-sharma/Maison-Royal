import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Maison Royale — Luxury Hotel & Events",
    short_name: "Maison Royale",
    description:
      "Luxury hotel, banquet hall, wedding venue, fine dining and events. Book your unforgettable experience.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0b0d",
    theme_color: "#c8a24b",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}
