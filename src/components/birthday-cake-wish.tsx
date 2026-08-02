"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import confetti from "canvas-confetti";
import { Sparkles, Flame, Heart } from "lucide-react";
import { fadeUp } from "@/lib/animation";

interface BirthdayCakeWishProps {
  name?: string;
  age?: number;
  finalMessage?: string;
}

export function BirthdayCakeWish({
  name = "Ashley",
  age = 19,
  finalMessage = "I hope this year is everything you deserve and more.",
}: BirthdayCakeWishProps) {
  const shouldReduceMotion = useReducedMotion();

  // 19 candles state: true = lit, false = extinguished
  const [litCandles, setLitCandles] = useState<boolean[]>(Array(19).fill(true));
  const [isCelebrationTriggered, setIsCelebrationTriggered] = useState(false);

  const litCount = litCandles.filter(Boolean).length;
  const isAllExtinguished = litCount === 0;

  const extinguishCandle = (index: number) => {
    if (!litCandles[index]) return;

    const nextState = [...litCandles];
    nextState[index] = false;
    setLitCandles(nextState);

    // If that was the last lit candle:
    if (nextState.filter(Boolean).length === 0 && !isCelebrationTriggered) {
      triggerCelebration();
    }
  };

  const extinguishAll = () => {
    setLitCandles(Array(19).fill(false));
    if (!isCelebrationTriggered) {
      triggerCelebration();
    }
  };

  const triggerCelebration = () => {
    setIsCelebrationTriggered(true);

    // Fire soft pink confetti burst
    if (!shouldReduceMotion) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#f43f5e", "#fb7185", "#fbcfe8", "#fef3c7", "#ffffff"],
      });

      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#f43f5e", "#fb7185", "#fbcfe8"],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#f43f5e", "#fb7185", "#fbcfe8"],
        });
      }, 400);
    }
  };

  return (
    <section id="birthday-wish" className="relative w-full py-28 px-4 sm:px-8 text-pink-50 overflow-hidden bg-gradient-to-b from-pink-950 via-[#1e0719] to-pink-950">
      {/* Film Grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-40 z-10" />

      {/* Dreamy Nighttime Starry Glow & Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full bg-gradient-to-tr from-pink-600/15 via-rose-500/15 to-amber-300/10 blur-[160px]" />

        {/* Twinkling Stars */}
        {isAllExtinguished && !shouldReduceMotion && (
          <div className="absolute inset-0">
            <div className="absolute top-12 left-1/4 w-1.5 h-1.5 rounded-full bg-pink-200 animate-ping" />
            <div className="absolute top-24 right-1/3 w-2 h-2 rounded-full bg-rose-200 animate-pulse" />
            <div className="absolute top-1/3 left-1/5 w-1 h-1 rounded-full bg-amber-200 animate-ping" />
            <div className="absolute bottom-1/4 right-1/4 w-2 h-2 rounded-full bg-pink-100 animate-pulse" />
          </div>
        )}
      </div>

      <div className="max-w-4xl mx-auto relative z-20 space-y-12">
        {/* Section Intro Header */}
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs text-pink-300 font-sans tracking-widest uppercase border border-pink-400/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>19 Candles Ceremony</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-2"
          >
            <p className="font-serif italic text-2xl sm:text-3xl text-pink-300/90 font-light">
              &ldquo;Okay, birthday girl...&rdquo;
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-pink-50 tracking-tight">
              Make a wish.
            </h2>
          </motion.div>

          <p className="text-pink-200/80 font-sans text-xs sm:text-sm font-light">
            {!isAllExtinguished
              ? `Tap the candles to blow them out (${litCount} left)`
              : "Your wish has been made ✨"}
          </p>
        </div>

        {/* Stylized 19-Candle Cake Component */}
        <div className="flex flex-col items-center justify-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative p-8 rounded-3xl glass-panel border border-pink-300/30 shadow-2xl shadow-pink-950/90 flex flex-col items-center justify-center max-w-lg w-full"
          >
            {/* Candle Rack: 19 Candles arranged in 2 arched tiers (10 top, 9 bottom) */}
            <div className="space-y-6 w-full flex flex-col items-center pb-6">
              {/* Tier 1 (10 Candles) */}
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                {litCandles.slice(0, 10).map((isLit, idx) => (
                  <CandleItem
                    key={idx}
                    index={idx}
                    isLit={isLit}
                    onTap={() => extinguishCandle(idx)}
                  />
                ))}
              </div>

              {/* Tier 2 (9 Candles) */}
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                {litCandles.slice(10, 19).map((isLit, idx) => (
                  <CandleItem
                    key={idx + 10}
                    index={idx + 10}
                    isLit={isLit}
                    onTap={() => extinguishCandle(idx + 10)}
                  />
                ))}
              </div>
            </div>

            {/* Stylized Layer Cake Base */}
            <div className="relative w-full max-w-sm h-28 rounded-2xl bg-gradient-to-r from-pink-400 via-rose-300 to-pink-400 shadow-xl border border-pink-200/50 flex flex-col items-center justify-center overflow-hidden">
              {/* Cake Icing Decor */}
              <div className="absolute top-0 inset-x-0 h-4 bg-pink-100/90 rounded-b-xl shadow-sm" />
              <div className="relative z-10 text-center font-serif text-pink-950 font-bold text-xl sm:text-2xl tracking-wide">
                Ashley &bull; {age}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-pink-900/80 font-sans font-semibold">
                August 3, 2026
              </div>
            </div>

            {/* Non-pointer / Accessibility Button */}
            {!isAllExtinguished && (
              <button
                onClick={extinguishAll}
                className="mt-6 text-xs font-sans text-pink-300 hover:text-pink-100 underline underline-offset-4 transition-colors focus:outline-none focus:ring-2 focus:ring-pink-300 rounded px-2 py-1"
              >
                Blow out all candles at once &#9825;
              </button>
            )}
          </motion.div>
        </div>

        {/* Celebration Birthday Message Reveal */}
        <AnimatePresence>
          {isAllExtinguished && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl mx-auto text-center glass-panel rounded-3xl p-10 sm:p-12 border border-pink-300/40 shadow-2xl shadow-rose-950/90 space-y-6"
            >
              <div className="w-14 h-14 rounded-full bg-pink-500/20 border border-pink-400/30 mx-auto flex items-center justify-center">
                <Heart className="w-7 h-7 text-rose-400 fill-rose-400 animate-pulse" />
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-3xl sm:text-5xl text-pink-50 font-normal leading-tight">
                  Happy 19th Birthday, {name} &#9825;
                </h3>
                <p className="font-sans text-pink-200/90 text-sm sm:text-base font-light leading-relaxed max-w-md mx-auto">
                  {finalMessage}
                </p>
              </div>

              <div className="pt-4 border-t border-pink-400/20 text-xs font-sans text-pink-300/70 uppercase tracking-widest">
                Forever celebrating you ✨
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

interface CandleItemProps {
  index: number;
  isLit: boolean;
  onTap: () => void;
}

function CandleItem({ index, isLit, onTap }: CandleItemProps) {
  return (
    <div
      onClick={onTap}
      tabIndex={0}
      role="button"
      aria-label={`Candle ${index + 1}: ${isLit ? "Lit (tap to blow out)" : "Extinguished"}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onTap();
        }
      }}
      className="relative flex flex-col items-center cursor-pointer group focus:outline-none"
    >
      {/* Flame Icon */}
      <div className="h-6 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {isLit ? (
            <motion.div
              key="flame"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 fill-amber-400 animate-pulse drop-shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
            </motion.div>
          ) : (
            <motion.div
              key="smoke"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8 }}
              className="text-[10px] text-gray-400 italic"
            >
              &bull;
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Candle Body */}
      <div className="w-2.5 sm:w-3 h-10 rounded-t-sm bg-gradient-to-b from-pink-200 to-rose-300 border border-pink-100/60 shadow-sm group-hover:scale-105 transition-transform" />
    </div>
  );
}
