"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Phone, Send, Sparkles } from "lucide-react";
import { BRAND } from "@/lib/data";

export function FloatingActions() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="w-[88vw] max-w-sm overflow-hidden rounded-2xl border border-gold/25 bg-card shadow-luxe"
            >
              <div className="flex items-center gap-3 bg-gold-gradient px-5 py-4 text-[#1b1714]">
                <Sparkles className="size-5" />
                <div>
                  <p className="font-display text-lg leading-none">Royale Concierge</p>
                  <p className="text-[11px] opacity-80">AI assistant · online</p>
                </div>
              </div>
              <div className="max-h-64 space-y-3 overflow-y-auto p-5 text-sm">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-background-alt px-4 py-2.5">
                  Welcome to Maison Royale. How may I assist with your stay,
                  wedding or event today?
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Book a room", "Plan a wedding", "Reserve a table"].map((q) => (
                    <button
                      key={q}
                      className="rounded-full border border-gold/30 px-3 py-1.5 text-xs text-gold-deep transition-colors hover:bg-gold/10 dark:text-gold-soft"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-border p-3">
                <input
                  placeholder="Type a message…"
                  className="w-full bg-transparent px-3 py-2 text-sm outline-none"
                />
                <button className="grid size-9 place-items-center rounded-full bg-gold-gradient text-[#1b1714]">
                  <Send className="size-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col gap-3">
          <a
            href={`https://wa.me/${BRAND.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="grid size-13 place-items-center rounded-full bg-[#25D366] p-3.5 text-white shadow-luxe transition-transform hover:scale-110"
          >
            <Phone className="size-5" />
          </a>
          <button
            aria-label="Open concierge chat"
            onClick={() => setChatOpen((v) => !v)}
            className="grid place-items-center rounded-full bg-gold-gradient p-3.5 text-[#1b1714] shadow-gold transition-transform hover:scale-110"
          >
            {chatOpen ? <X className="size-5" /> : <MessageCircle className="size-5" />}
          </button>
        </div>
      </div>
    </>
  );
}
