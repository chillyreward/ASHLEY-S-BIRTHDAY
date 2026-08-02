"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import { FinalSectionData } from "@/data/birthday";
import { Mail, Sparkles, Heart } from "lucide-react";

interface FinalRevealProps {
  data: FinalSectionData;
}

export function FinalReveal({ data }: FinalRevealProps) {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="final-reveal" className="relative w-full min-h-screen flex flex-col items-center justify-between py-24 px-4 sm:px-8 text-pink-50 overflow-hidden bg-pink-950">
      {/* Background Film Grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-40 z-20" />

      {/* Ambient Pink Glowing Light Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div
          animate={
            shouldReduceMotion
              ? { opacity: 0.2 }
              : {
                  opacity: [0.15, 0.35, 0.15],
                  scale: [1, 1.08, 1],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[45rem] rounded-full bg-gradient-to-tr from-pink-500/20 via-rose-500/20 to-amber-300/10 blur-[160px]"
        />

        {!shouldReduceMotion && (
          <>
            <div className="absolute top-1/4 left-1/5 w-3 h-3 rounded-full bg-pink-300/30 blur-[2px] animate-float" />
            <div className="absolute bottom-1/3 right-1/4 w-4 h-4 rounded-full bg-rose-400/20 blur-[3px] animate-float-delayed" />
          </>
        )}
      </div>

      {/* Fullscreen Photo Background (Revealed on Open) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.15, filter: "blur(16px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full z-0"
          >
            <Image
              src={data.finalImage}
              alt="Ashley final portrait memory"
              fill
              priority
              className="object-cover object-center brightness-[0.68] contrast-[1.05]"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pink-950 via-pink-950/60 to-pink-950/40" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Stage Container */}
      <div className="relative z-30 max-w-xl mx-auto w-full text-center flex flex-col items-center justify-center my-auto min-h-[60vh]">
        {!isOpen ? (
          /* Opening Sequence Stage */
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="glass-panel rounded-3xl p-8 sm:p-12 border border-pink-300/30 shadow-2xl shadow-pink-950/80 space-y-8 flex flex-col items-center max-w-md w-full"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500/20 to-rose-600/20 border border-pink-400/30 flex items-center justify-center text-pink-200">
              <Mail className="w-7 h-7 text-pink-300" />
            </div>

            <div className="space-y-3">
              <p className="font-serif italic text-2xl sm:text-3xl text-pink-300/90 font-light">
                &ldquo;{data.openingWait}&rdquo;
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl text-pink-50 font-normal">
                &ldquo;{data.openingNotice}&rdquo;
              </h2>
            </div>

            <motion.button
              whileHover={shouldReduceMotion ? {} : { scale: 1.06, boxShadow: "0 0 30px rgba(244, 63, 94, 0.6)" }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.94 }}
              onClick={() => setIsOpen(true)}
              className="px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 text-white font-sans text-sm sm:text-base font-medium tracking-widest uppercase shadow-2xl shadow-rose-950/60 border border-pink-200/40 backdrop-blur-md transition-all cursor-pointer flex items-center gap-2"
            >
              <span>OPEN &#9825;</span>
            </motion.button>
          </motion.div>
        ) : (
          /* Final Text Sequence Reveal */
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 flex flex-col items-center px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-12 h-12 rounded-full bg-pink-500/20 border border-pink-400/30 flex items-center justify-center"
            >
              <Sparkles className="w-6 h-6 text-pink-300" />
            </motion.div>

            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="font-serif italic text-2xl sm:text-3xl text-pink-200/90 font-light drop-shadow-md"
              >
                &ldquo;{data.line1}&rdquo;
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.4 }}
                className="font-serif italic text-2xl sm:text-4xl text-pink-100 font-normal drop-shadow-lg"
              >
                &ldquo;{data.line2}&rdquo;
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 2.2 }}
                className="font-serif text-4xl sm:text-6xl text-pink-50 font-medium tracking-tight pt-4 drop-shadow-xl"
              >
                {data.line3}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 3.0 }}
                className="font-cursive text-3xl sm:text-5xl text-rose-300 font-bold tracking-wide pt-2 drop-shadow-lg"
              >
                {data.line4}
              </motion.p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Subtle Footer */}
      <footer className="relative z-30 text-center pt-10">
        <p className="text-[11px] font-sans tracking-widest text-pink-300/50 uppercase flex items-center justify-center gap-1.5">
          <span>{data.footerText}</span>
          <Heart className="w-3 h-3 text-rose-400/60 fill-rose-400/40 inline" />
        </p>
      </footer>
    </section>
  );
}
