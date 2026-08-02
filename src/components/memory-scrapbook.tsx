"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import { MemoryScrapbookItem } from "@/data/birthday";
import { Sparkles, Calendar, Heart, X, Maximize2 } from "lucide-react";
import { fadeUp, springs } from "@/lib/animation";

interface MemoryScrapbookProps {
  items: MemoryScrapbookItem[];
}

export function MemoryScrapbook({ items }: MemoryScrapbookProps) {
  const [activeMemory, setActiveMemory] = useState<MemoryScrapbookItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="memory-scrapbook" className="relative w-full py-28 px-4 sm:px-8 text-pink-50 overflow-hidden">
      {/* Background Film Grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-40 z-10" />

      {/* Soft Ambient Glows */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-pink-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[30rem] h-[30rem] rounded-full bg-rose-600/10 blur-[150px] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-3xl mx-auto text-center mb-20 relative z-20 space-y-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs text-pink-300 font-sans tracking-widest uppercase border border-pink-400/20"
        >
          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
          <span>Interactive Scrapbook</span>
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="font-serif text-3xl sm:text-5xl font-light text-pink-100 italic"
        >
          Things I want to remember.
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-pink-200/80 font-sans text-sm sm:text-base max-w-md mx-auto font-light leading-relaxed"
        >
          Tap any photograph to unfold the memory behind it.
        </motion.p>
      </div>

      {/* Scrapbook Grid of Polaroids & Paper Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 relative z-20">
        {items.map((item, idx) => {
          const rotationAngle = shouldReduceMotion ? 0 : item.rotation || (idx % 2 === 0 ? -3 : 3);

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30, rotate: rotationAngle }}
              whileInView={{ opacity: 1, y: 0, rotate: rotationAngle }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { y: -8, rotate: 0, scale: 1.02, transition: springs.bouncy }
              }
              onClick={() => setActiveMemory(item)}
              tabIndex={0}
              role="button"
              aria-label={`Open memory: ${item.caption}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveMemory(item);
                }
              }}
              className="group relative cursor-pointer p-4 pb-6 bg-pink-50/95 text-pink-950 rounded-xl shadow-xl shadow-pink-950/50 border border-pink-200/60 backdrop-blur-md select-none focus:outline-none focus:ring-4 focus:ring-pink-400"
            >
              {/* Washi Tape Strip */}
              <div
                className={`absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 ${
                  item.tapeColor || "bg-pink-300/50"
                } backdrop-blur-sm -rotate-2 border border-white/40 shadow-sm z-30 pointer-events-none`}
              />

              {/* Polaroid Image Frame */}
              <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-pink-200/30">
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  loading="lazy"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-pink-950/5 group-hover:bg-transparent transition-colors" />

                {/* Discovery Prompt Badge */}
                {item.prompt && (
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] text-pink-200 font-sans tracking-wide flex items-center gap-1 opacity-90">
                    <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                    <span>{item.prompt}</span>
                  </div>
                )}

                <div className="absolute bottom-2.5 right-2.5 p-1.5 rounded-full bg-black/60 backdrop-blur-md text-pink-200 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Handwritten Polaroid Caption */}
              <div className="pt-4 px-1 space-y-1 text-center">
                <p className="font-cursive text-xl text-pink-950 font-bold tracking-wide">
                  {item.caption}
                </p>
                {item.date && (
                  <p className="font-sans text-[11px] uppercase tracking-wider text-pink-800/70 font-semibold">
                    {item.date}
                  </p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Expanded Memory Modal */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-pink-50 text-pink-950 rounded-3xl p-6 sm:p-8 border border-pink-200 shadow-2xl shadow-pink-950/90 cursor-default space-y-6"
            >
              <button
                onClick={() => setActiveMemory(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-pink-200/60 hover:bg-pink-300/80 text-pink-950 transition-colors focus:outline-none"
                aria-label="Close memory"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-pink-200/40">
                <Image
                  src={activeMemory.image}
                  alt={activeMemory.caption}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 700px"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-cursive text-3xl text-pink-950 font-bold">
                    {activeMemory.caption}
                  </h3>
                  {activeMemory.date && (
                    <span className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-pink-800">
                      <Calendar className="w-3.5 h-3.5 text-pink-600" />
                      {activeMemory.date}
                    </span>
                  )}
                </div>

                {activeMemory.note && (
                  <p className="font-sans text-sm sm:text-base text-pink-900/90 font-light leading-relaxed pt-2 border-t border-pink-200">
                    {activeMemory.note}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
