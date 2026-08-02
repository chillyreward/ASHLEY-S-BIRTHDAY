"use client";

import { motion } from "motion/react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { Heart } from "lucide-react";

export function NavigationBar() {
  const scrollProgress = useScrollProgress();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 py-3 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-pink-400/20 backdrop-blur-md"
        >
          <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 animate-pulse" />
          <span className="text-xs font-semibold tracking-wider text-pink-200 uppercase font-sans">
            Ashley &bull; 19
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[11px] tracking-widest text-pink-300/80 font-serif italic"
        >
          August 3, 2026
        </motion.div>
      </div>

      {/* Top Progress Line */}
      <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-pink-950/40">
        <motion.div
          className="h-full bg-gradient-to-r from-pink-400 via-rose-400 to-pink-300 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
