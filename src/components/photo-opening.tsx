"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";

interface PhotoOpeningProps {
  photo1?: string;
  photo2?: string;
  onOpen: () => void;
}

export function PhotoOpening({
  photo1 = "/images/ashley-01.jpg",
  photo2 = "/images/ashley-02.jpg",
  onOpen,
}: PhotoOpeningProps) {
  const shouldReduceMotion = useReducedMotion();

  // Sequence state:
  // 0: Photo 1 focus reveal
  // 1: Photo 2 crossfade transition
  // 2: Narrative text reveal ("Before anything else...")
  // 3: Second narrative text ("I wanted you to see something.") & "OPEN ♡" button
  // 4: Opening transition trigger (zooming outward, pink light spreading)
  const [stage, setStage] = useState<0 | 1 | 2 | 3 | 4>(0);

  useEffect(() => {
    // Stage 0 -> 1: Crossfade to photo 2 after initial settle
    const timer1 = setTimeout(() => {
      setStage(1);
    }, 2400);

    // Stage 1 -> 2: Reveal "Before anything else..."
    const timer2 = setTimeout(() => {
      setStage(2);
    }, 4800);

    // Stage 2 -> 3: Reveal "I wanted you to see something." and OPEN button
    const timer3 = setTimeout(() => {
      setStage(3);
    }, 6800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleOpenClick = () => {
    setStage(4);
    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <div className="relative w-full min-h-screen-svh flex flex-col items-center justify-center overflow-hidden bg-pink-950 text-pink-50 select-none">
      {/* Background Film Grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none z-20 opacity-40" />

      {/* Ambient Pink Soft Glow Lights */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div
          animate={
            shouldReduceMotion
              ? { opacity: 0.15 }
              : {
                  opacity: [0.15, 0.3, 0.15],
                  scale: [1, 1.1, 1],
                }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full bg-gradient-to-tr from-pink-500/20 via-rose-500/20 to-pink-300/10 blur-[130px]"
        />

        {/* Floating Particles */}
        {!shouldReduceMotion && (
          <>
            <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-pink-300/30 blur-[2px] animate-float" />
            <div className="absolute bottom-1/3 right-1/3 w-4 h-4 rounded-full bg-rose-400/20 blur-[3px] animate-float-delayed" />
            <div className="absolute top-2/3 left-1/5 w-2 h-2 rounded-full bg-pink-200/40 blur-[1px] animate-float" />
          </>
        )}
      </div>

      {/* Fullscreen Photo Container */}
      <div className="absolute inset-0 w-full h-full z-0">
        <AnimatePresence mode="sync">
          {stage < 1 && (
            <motion.div
              key="opening-photo-1"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.1, filter: "blur(16px)" }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                    }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.05, filter: "blur(8px)" }
              }
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full"
            >
              <Image
                src={photo1}
                alt="Ashley portrait memory photograph"
                fill
                priority
                className="object-cover object-center brightness-[0.72] contrast-[1.05]"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-950 via-pink-950/40 to-pink-950/20" />
            </motion.div>
          )}

          {stage >= 1 && (
            <motion.div
              key="opening-photo-2"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.08, filter: "blur(12px)" }
              }
              animate={
                stage === 4
                  ? shouldReduceMotion
                    ? { opacity: 0 }
                    : { scale: 1.25, opacity: 0, filter: "blur(10px)" }
                  : shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, filter: "blur(0px)" }
              }
              transition={{
                duration: stage === 4 ? 1.2 : 2.0,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative w-full h-full"
            >
              <Image
                src={photo2}
                alt="Ashley second photograph memory"
                fill
                priority
                className="object-cover object-center brightness-[0.7] contrast-[1.05]"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-950 via-pink-950/50 to-pink-950/30" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stage 4 Burst Overlay */}
      <AnimatePresence>
        {stage === 4 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 z-30 pointer-events-none bg-radial from-pink-400/40 via-rose-500/20 to-transparent blur-2xl"
          />
        )}
      </AnimatePresence>

      {/* Center Narrative Overlay */}
      <div className="relative z-30 max-w-xl px-6 text-center flex flex-col items-center justify-center space-y-6">
        <AnimatePresence mode="wait">
          {stage >= 2 && stage < 4 && (
            <motion.div
              key="narrative-container"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 flex flex-col items-center"
            >
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="font-serif text-2xl sm:text-4xl text-pink-100 font-light italic tracking-wide drop-shadow-lg"
              >
                &ldquo;Before anything else...&rdquo;
              </motion.p>

              {stage >= 3 && (
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.4 }}
                  className="font-serif text-3xl sm:text-5xl text-pink-50 font-normal tracking-tight drop-shadow-xl"
                >
                  &ldquo;I wanted you to see something.&rdquo;
                </motion.p>
              )}

              {stage >= 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="pt-6"
                >
                  <motion.button
                    whileHover={shouldReduceMotion ? {} : { scale: 1.06, boxShadow: "0 0 30px rgba(244, 63, 94, 0.6)" }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.94 }}
                    onClick={handleOpenClick}
                    focus-visible="ring-2 ring-pink-300 outline-none"
                    aria-label="Open experience"
                    className="px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 text-white font-sans text-sm sm:text-base font-medium tracking-widest uppercase shadow-2xl shadow-rose-900/60 border border-pink-200/40 backdrop-blur-md transition-all cursor-pointer flex items-center gap-3 group min-h-[44px]"
                  >
                    <span>OPEN &#9825;</span>
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
