"use client";

import { motion } from "motion/react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

interface NavigationBarProps {
  currentStage?: number;
  totalStages?: number;
}

export function NavigationBar({ currentStage = 1, totalStages = 7 }: NavigationBarProps) {
  const scrollProgress = useScrollProgress();

  const formattedCurrent = String(currentStage).padStart(2, "0");
  const formattedTotal = String(totalStages).padStart(2, "0");

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 py-3 sm:py-4 pt-safe pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Minimal Progress Badge: ♡ 01 / 07 */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full glass-panel border border-pink-400/20 backdrop-blur-md text-[11px] sm:text-xs font-sans tracking-wider text-pink-200"
        >
          <span className="text-rose-400 text-xs sm:text-sm">&#9825;</span>
          <span className="font-semibold text-pink-100">{formattedCurrent}</span>
          <span className="text-pink-400/60">/</span>
          <span className="text-pink-300/70">{formattedTotal}</span>
        </motion.div>

        {/* Minimal Subtle Date Identifier */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[10px] sm:text-[11px] tracking-wider sm:tracking-widest text-pink-300/80 font-serif italic truncate max-w-[140px] sm:max-w-none text-right"
        >
          Ashley &bull; Aug 3, 2026
        </motion.div>
      </div>

      {/* Top Subtle Scroll Progress Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-pink-950/40">
        <motion.div
          className="h-full bg-gradient-to-r from-pink-400 via-rose-400 to-pink-300 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
