"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import { EnvelopeSurprise } from "@/data/birthday";
import { Mail, Gift, FileText, Image as ImageIcon, Sparkles, X } from "lucide-react";
import { fadeUp } from "@/lib/animation";

interface DigitalSurprisesProps {
  surprises: EnvelopeSurprise[];
}

export function DigitalSurprises({ surprises }: DigitalSurprisesProps) {
  const [openedIds, setOpenedIds] = useState<Set<string>>(new Set());
  const [activeSurprise, setActiveSurprise] = useState<EnvelopeSurprise | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = (surprise: EnvelopeSurprise) => {
    setOpenedIds((prev) => new Set(prev).add(surprise.id));
    setActiveSurprise(surprise);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSurprise(null);
    };
    if (activeSurprise) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSurprise]);

  const hasOpenedMultiple = openedIds.size >= 3;

  return (
    <section id="digital-surprises" className="relative w-full py-28 px-4 sm:px-8 text-pink-50 overflow-hidden">
      {/* Background Film Grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-40 z-10" />

      {/* Ambient Pink Glow Orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-rose-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[32rem] h-[32rem] rounded-full bg-pink-600/10 blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-20 space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs text-pink-300 font-sans tracking-widest uppercase border border-pink-400/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-spin" />
            <span>Digital Gift Wall</span>
          </motion.div>

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-serif text-3xl sm:text-5xl font-light text-pink-100 italic"
          >
            Little surprises waiting for you.
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-pink-200/80 font-sans text-sm sm:text-base max-w-md mx-auto font-light leading-relaxed"
          >
            Tap an envelope, gift, or card to unwrap a hidden note.
          </motion.p>
        </div>

        {/* Gift Wall Grid of Interactive Objects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {surprises.map((item, idx) => {
            const isOpened = openedIds.has(item.id);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : item.type === "gift"
                    ? { rotate: [0, -3, 3, 0], scale: 1.04 }
                    : { y: -8, scale: 1.03 }
                }
                whileTap={{ scale: 0.96 }}
                onClick={() => handleOpen(item)}
                tabIndex={0}
                role="button"
                aria-label={`Open ${item.type}: ${item.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpen(item);
                  }
                }}
                className={`group relative cursor-pointer p-6 sm:p-8 rounded-3xl glass-panel border transition-all duration-300 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 flex flex-col justify-between min-h-[220px] ${
                  isOpened
                    ? "border-pink-400/40 bg-pink-900/20"
                    : "border-pink-300/20 hover:border-pink-300/50 shadow-xl shadow-pink-950/60"
                }`}
              >
                {/* Top Badge & Type Icon */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500/20 to-rose-600/20 border border-pink-400/30 flex items-center justify-center text-pink-200 group-hover:scale-110 transition-transform">
                    {item.type === "envelope" && <Mail className="w-6 h-6 text-pink-300" />}
                    {item.type === "gift" && <Gift className="w-6 h-6 text-rose-300" />}
                    {item.type === "card" && <FileText className="w-6 h-6 text-amber-300" />}
                    {item.type === "photo" && <ImageIcon className="w-6 h-6 text-pink-300" />}
                    {item.type === "letter" && <Mail className="w-6 h-6 text-rose-300" />}
                  </div>

                  <span className="text-xl" aria-hidden="true">{item.stamp || "💖"}</span>
                </div>

                {/* Object Content Prompt */}
                <div className="space-y-2 pt-4">
                  <span className="text-[11px] font-sans uppercase tracking-widest text-pink-300/70">
                    {item.sender}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-pink-100 font-medium group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                </div>

                {/* Bottom Instruction Pill */}
                <div className="pt-4 border-t border-pink-400/15 flex items-center justify-between text-xs font-sans text-pink-300/80">
                  <span className="font-semibold tracking-wide text-rose-300">
                    {isOpened ? "Opened ♡" : item.instruction}
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">&rarr;</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Milestone Reveal After Opening Several Objects */}
        {hasOpenedMultiple && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center pt-8 space-y-4"
          >
            <p className="font-serif italic text-2xl sm:text-4xl text-pink-200 font-light">
              &ldquo;Okay... I have one more.&rdquo;
            </p>
            <p className="text-xs font-sans uppercase tracking-widest text-pink-300/60">
              Scroll down to read your birthday letter &darr;
            </p>
          </motion.div>
        )}
      </div>

      {/* Opened Content Detail Modal */}
      <AnimatePresence>
        {activeSurprise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveSurprise(null)}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={activeSurprise.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl cursor-zoom-out"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : activeSurprise.type === "card"
                  ? { rotateY: 90, opacity: 0 }
                  : { scale: 0.85, opacity: 0, y: 25 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { rotateY: 0, scale: 1, opacity: 1, y: 0 }
              }
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full glass-panel rounded-3xl p-8 sm:p-10 border border-pink-300/40 shadow-2xl shadow-pink-950/90 cursor-default space-y-6"
            >
              <button
                onClick={() => setActiveSurprise(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close surprise note"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <span className="text-3xl" aria-hidden="true">{activeSurprise.stamp || "💌"}</span>
                <div>
                  <span className="text-xs font-sans uppercase tracking-widest text-pink-300">
                    {activeSurprise.sender}
                  </span>
                  <h3 className="font-serif text-2xl text-pink-50 font-normal">
                    {activeSurprise.title}
                  </h3>
                </div>
              </div>

              {activeSurprise.image && (
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden">
                  <Image
                    src={activeSurprise.image}
                    alt={activeSurprise.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 500px"
                  />
                </div>
              )}

              <p className="text-pink-100/90 text-sm sm:text-base font-sans font-light leading-relaxed pt-2 border-t border-pink-400/20">
                {activeSurprise.content}
              </p>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setActiveSurprise(null)}
                  className="px-6 py-2.5 rounded-full bg-pink-500/80 hover:bg-pink-500 text-white font-sans text-xs uppercase tracking-wider font-semibold shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 min-h-[44px]"
                >
                  Close ♡
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
