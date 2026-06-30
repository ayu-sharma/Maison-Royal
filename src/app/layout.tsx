import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maisonroyale.com"),
  title: {
    default: "Maison Royale — Luxury Hotel, Banquet & Events",
    template: "%s · Maison Royale",
  },
  description:
    "Experience luxury beyond expectations. Book five-star hotel rooms, plan dream weddings, reserve banquet halls, fine dining and corporate events at Maison Royale.",
  keywords: [
    "luxury hotel",
    "banquet hall",
    "wedding venue",
    "fine dining",
    "corporate events",
    "Hyderabad luxury hotel",
  ],
  openGraph: {
    title: "Maison Royale — Luxury Hotel, Banquet & Events",
    description: "A sanctuary of timeless luxury. Stay, celebrate, gather.",
    type: "website",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0d" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${cormorant.variable}`}>
      <body className="min-h-screen antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
          <Toaster position="top-center" theme="dark" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
