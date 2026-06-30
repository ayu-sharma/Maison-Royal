"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { navLinks } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { cn, EASE } from "@/lib/utils";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- avoid SSR hydration mismatch
  useEffect(() => setMounted(true), []);
  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="grid size-10 place-items-center rounded-full border border-gold/30 text-foreground transition-colors hover:bg-gold/10"
    >
      {mounted && theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- close mobile menu on route change
  useEffect(() => setOpen(false), [pathname]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "glass border-b border-gold/15 py-3 shadow-luxe"
          : "bg-transparent py-5"
      )}
    >
      <nav className="container-luxe flex items-center justify-between gap-3">
        <Link href="/" className="group flex shrink-0 flex-col leading-none">
          <span
            className={cn(
              "font-display text-2xl font-semibold tracking-wide transition-colors",
              scrolled ? "text-foreground" : "text-white"
            )}
          >
            Maison <span className="text-gradient-gold">Royale</span>
          </span>
          <span
            className={cn(
              "mt-0.5 whitespace-nowrap text-[9px] uppercase tracking-luxe transition-colors",
              scrolled ? "text-muted" : "text-white/70"
            )}
          >
            Hotel · Banquet · Events
          </span>
        </Link>

        <ul className="hidden flex-nowrap items-center gap-0.5 xl:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-medium uppercase tracking-normal transition-colors 2xl:px-3.5 2xl:text-xs 2xl:tracking-wider",
                    scrolled ? "text-foreground/80 hover:text-gold-deep dark:hover:text-gold" : "text-white/85 hover:text-white",
                    active && "text-gold"
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2.5 -bottom-0.5 h-px bg-gold 2xl:inset-x-3"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <div className="hidden lg:block">
            <Button href="/book" size="sm" variant={scrolled ? "primary" : "light"}>
              Book Now
            </Button>
          </div>
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className={cn(
              "grid size-10 place-items-center rounded-full border xl:hidden",
              scrolled ? "border-gold/30 text-foreground" : "border-white/40 text-white"
            )}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 xl:hidden"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="absolute right-0 top-0 h-full w-[82%] max-w-sm overflow-y-auto bg-background p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl">
                  Maison <span className="text-gradient-gold">Royale</span>
                </span>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                    className="grid size-10 place-items-center rounded-full border border-border"
                  >
                    <X className="size-5" />
                  </button>
                </div>
              </div>
              <div className="gold-divider my-6" />
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "block rounded-xl px-4 py-3 font-display text-2xl transition-colors",
                        pathname === link.href ? "text-gold" : "text-foreground hover:text-gold-deep"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6">
                <Button href="/book" size="lg" className="w-full">
                  Book Now
                </Button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
