"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { NineteenThing } from "@/data/birthday";
import { ChevronLeft, ChevronRight, Sparkles, Heart } from "lucide-react";
import { springs } from "@/lib/animation";

interface NineteenThingsProps {
  items: NineteenThing[];
}

export function NineteenThings({ items }: NineteenThingsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isCompleted, setIsCompleted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const total = items.length;
  const currentItem = items[currentIndex];

  const handleNext = useCallback(() => {
    if (currentIndex < total - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    } else if (currentIndex === total - 1) {
      setIsCompleted(true);
    }
  }, [currentIndex, total]);

  const handlePrev = useCallback(() => {
    if (isCompleted) {
      setIsCompleted(false);
      return;
    }
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex, isCompleted]);

  // Keyboard Navigation (Arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  // Directional slide variants for cards
  const cardVariants = {
    enter: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? 100 : -100,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: springs.snappy,
    },
    exit: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? -100 : 100,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.95,
      transition: { duration: 0.35 },
    }),
  };

  return (
    <section id="nineteen-things" className="relative w-full py-28 px-4 sm:px-8 text-pink-50 overflow-hidden">
      {/* Background Film Grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-40 z-10" />

      {/* Floating Light Ambient Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] rounded-full bg-pink-500/10 blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-20 space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs text-pink-300 font-sans tracking-widest uppercase border border-pink-400/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-spin" />
            <span>Celebrating 19 Years</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl font-light text-pink-100 italic"
          >
            19 things I love about you.
          </motion.h2>
        </div>

        {!isCompleted ? (
          /* Card Deck Display */
          <div className="space-y-8 flex flex-col items-center">
            {/* Minimal Card Counter: 01 / 19 */}
            <div className="flex items-center justify-between w-full max-w-lg px-4 text-xs font-sans text-pink-300/80 tracking-widest">
              <span className="font-semibold text-pink-100">
                {String(currentIndex + 1).padStart(2, "0")} <span className="text-pink-400/50">/</span> {String(total).padStart(2, "0")}
              </span>
              <span className="text-pink-300/60 uppercase text-[10px] tracking-wider">
                {currentItem.category || "Quality"}
              </span>
            </div>

            {/* Interactive Single Card Stage */}
            <div className="relative w-full max-w-lg min-h-[340px] sm:min-h-[380px] flex items-center justify-center">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={currentItem.id}
                  custom={direction}
                  variants={cardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) handleNext();
                    if (info.offset.x > 50) handlePrev();
                  }}
                  tabIndex={0}
                  role="region"
                  aria-label={`Card ${currentIndex + 1} of 19: ${currentItem.title}`}
                  className="absolute inset-0 glass-panel rounded-3xl p-8 sm:p-10 border border-pink-300/30 shadow-2xl shadow-pink-950/70 flex flex-col justify-between cursor-grab active:cursor-grabbing space-y-6 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-full bg-pink-500/20 border border-pink-400/30 flex items-center justify-center font-serif text-pink-200 text-sm font-semibold">
                      #{currentItem.id}
                    </span>
                    <Heart className="w-5 h-5 text-rose-400/70 fill-rose-400/30" />
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl sm:text-4xl text-pink-50 font-normal leading-tight">
                      {currentItem.title}
                    </h3>
                    <p className="text-pink-200/90 text-sm sm:text-base font-sans font-light leading-relaxed">
                      {currentItem.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-sans text-pink-300/60 pt-4 border-t border-pink-400/15">
                    <span>Swipe or use keyboard arrow keys</span>
                    <span>Card {currentIndex + 1} of 19</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-6 pt-4">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="p-3.5 rounded-full glass-panel text-pink-200 hover:text-white hover:border-pink-300/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Previous reason card"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNext}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 text-white font-sans text-xs sm:text-sm tracking-wider font-medium uppercase shadow-lg shadow-pink-950/50 border border-pink-200/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 min-h-[44px]"
                aria-label={currentIndex === total - 1 ? "Finish card deck" : "Next reason card"}
              >
                <span>{currentIndex === total - 1 ? "Finish" : "Next Reason"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Final Card Sequence Reveal */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl mx-auto glass-panel rounded-3xl p-10 sm:p-14 border border-pink-300/40 shadow-2xl shadow-rose-950/80 text-center space-y-8"
          >
            <div className="w-14 h-14 rounded-full bg-pink-500/20 border border-pink-400/30 mx-auto flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-pink-300" />
            </div>

            <div className="space-y-4">
              <span className="text-xs font-sans uppercase tracking-widest text-pink-300/70">
                Beyond 19 Reasons
              </span>
              <h3 className="font-serif text-3xl sm:text-5xl text-pink-50 font-normal leading-tight tracking-tight drop-shadow-lg">
                &ldquo;19 was never going to be enough.&rdquo;
              </h3>
              <p className="text-pink-200/80 font-sans text-sm sm:text-base font-light leading-relaxed max-w-md mx-auto">
                Because every single day with you adds a new reason to love you even more.
              </p>
            </div>

            <div className="pt-6 border-t border-pink-400/20 flex flex-col items-center gap-3">
              <button
                onClick={() => {
                  setCurrentIndex(0);
                  setIsCompleted(false);
                }}
                className="text-xs font-sans text-pink-300 hover:text-pink-100 underline underline-offset-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 rounded px-2 py-1"
              >
                Replay 19 Reasons
              </button>
              <div className="text-xs font-sans text-pink-200/50 uppercase tracking-widest pt-2">
                Scroll down for your memory scrapbook &darr;
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
