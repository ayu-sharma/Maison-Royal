import type { MetadataRoute } from "next";
import { rooms, navLinks } from "@/lib/data";

const base = "https://maisonroyale.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...navLinks.map((l) => l.href), "/book", "/amenities"];
  const staticRoutes = pages.map((href) => ({
    url: `${base}${href}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: href === "/" ? 1 : 0.7,
  }));
  const roomRoutes = rooms.map((r) => ({
    url: `${base}/rooms/${r.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));
  return [...staticRoutes, ...roomRoutes];
}
