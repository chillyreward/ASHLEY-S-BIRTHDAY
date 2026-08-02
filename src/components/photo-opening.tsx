"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { Sparkles, ChevronDown } from "lucide-react";

interface PhotoOpeningProps {
  heroImages: string[];
  openingPhrases: {
    subtleGreeting: string;
    preludeText: string;
    curiosityPrompt: string;
  };
  onPhotoClick?: (src: string) => void;
}

export function PhotoOpening({
  heroImages,
  openingPhrases,
  onPhotoClick,
}: PhotoOpeningProps) {
  const [currentStage, setCurrentStage] = useState<0 | 1 | 2>(0);

  const primaryPhoto = heroImages[0] || "/images/ashley-01.jpg";
  const secondaryPhoto = heroImages[1] || "/images/ashley-02.jpg";

  const handleNextStage = () => {
    if (currentStage < 2) {
      setCurrentStage((prev) => (prev + 1) as 0 | 1 | 2);
    } else {
      document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-pink-950 text-pink-50">
      {/* Background Film Grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none z-10" />

      {/* Soft Floating Pink Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-1/4 left-1/5 w-64 h-64 rounded-full bg-pink-500/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-rose-500/10 blur-3xl animate-float-delayed" />
      </div>

      {/* Full-Screen Image Composition Container */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="wait">
          {currentStage === 0 && (
            <motion.div
              key="photo-1"
              initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full cursor-pointer"
              onClick={() => onPhotoClick?.(primaryPhoto)}
            >
              <Image
                src={primaryPhoto}
                alt="Ashley opening memory"
                fill
                priority
                className="object-cover object-center brightness-[0.75] contrast-[1.05]"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-950 via-pink-950/40 to-transparent" />
            </motion.div>
          )}

          {currentStage >= 1 && (
            <motion.div
              key="photo-2"
              initial={{ opacity: 0, scale: 1.08, filter: "blur(15px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full cursor-pointer"
              onClick={() => onPhotoClick?.(secondaryPhoto)}
            >
              <Image
                src={secondaryPhoto}
                alt="Ashley memory two"
                fill
                priority
                className="object-cover object-center brightness-[0.7] contrast-[1.05]"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-950 via-pink-950/50 to-transparent" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Overlay Content */}
      <div className="relative z-20 max-w-2xl px-6 text-center flex flex-col items-center justify-center space-y-8 min-h-screen py-20">
        <AnimatePresence mode="wait">
          {currentStage === 0 && (
            <motion.div
              key="text-stage-0"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="space-y-6 flex flex-col items-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs text-pink-200 tracking-wider uppercase font-sans">
                <Sparkles className="w-3.5 h-3.5 text-pink-300 animate-spin" />
                Memory No. 01
              </span>
              <h2 className="font-serif text-4xl sm:text-6xl text-pink-100 font-light italic tracking-tight drop-shadow-md">
                &ldquo;{openingPhrases.subtleGreeting}&rdquo;
              </h2>
              <p className="text-pink-200/80 font-sans text-sm sm:text-base max-w-md font-light">
                Click to step into the memories we&apos;ve shared.
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNextStage}
                className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500/80 to-rose-600/80 text-white font-sans text-sm tracking-wide shadow-lg shadow-pink-900/40 border border-pink-300/30 backdrop-blur-md transition-all flex items-center gap-2"
              >
                <span>Look at this</span>
                <ChevronDown className="w-4 h-4" />
              </motion.button>
            </motion.div>
          )}

          {currentStage === 1 && (
            <motion.div
              key="text-stage-1"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1 }}
              className="space-y-6 flex flex-col items-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs text-pink-200 tracking-wider uppercase font-sans">
                <Sparkles className="w-3.5 h-3.5 text-rose-300" />
                Memory No. 02
              </span>
              <h2 className="font-serif text-4xl sm:text-6xl text-pink-100 font-light italic tracking-tight drop-shadow-md">
                &ldquo;{openingPhrases.preludeText}&rdquo;
              </h2>
              <p className="text-pink-200/80 font-sans text-sm sm:text-base max-w-md font-light">
                There is a story of how we got here...
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNextStage}
                className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-sans text-sm tracking-wide shadow-xl shadow-pink-900/50 border border-pink-200/40 transition-all flex items-center gap-2"
              >
                <span>{openingPhrases.curiosityPrompt}</span>
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </motion.button>
            </motion.div>
          )}

          {currentStage === 2 && (
            <motion.div
              key="text-stage-2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 flex flex-col items-center"
            >
              <span className="text-pink-300 font-cursive text-3xl sm:text-4xl drop-shadow">
                Our Relationship Journey
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl text-pink-50 leading-tight">
                Before You Turn 19...
              </h1>
              <p className="text-pink-200/90 text-sm sm:text-base max-w-lg font-light leading-relaxed">
                Let&apos;s travel back through time and relive how every single moment led us right here.
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-4 px-10 py-4 rounded-full bg-pink-500/90 text-white font-sans font-medium text-sm tracking-wider shadow-2xl shadow-pink-600/50 border border-pink-200/50 flex items-center gap-3 group"
              >
                <span>Begin Our Story</span>
                <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
