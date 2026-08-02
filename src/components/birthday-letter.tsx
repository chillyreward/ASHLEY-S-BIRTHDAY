"use client";

import { motion, useReducedMotion } from "motion/react";
import { BirthdayLetter } from "@/data/birthday";
import { Sparkles, Heart } from "lucide-react";
import { fadeUp } from "@/lib/animation";

interface BirthdayLetterComponentProps {
  letter: BirthdayLetter;
}

export function BirthdayLetterComponent({ letter }: BirthdayLetterComponentProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="birthday-letter" className="relative w-full py-28 px-4 sm:px-8 text-pink-50 overflow-hidden">
      {/* Background Film Grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-40 z-10" />

      {/* Ambient Pink & Rose Soft Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] rounded-full bg-rose-500/10 blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-20 space-y-16">
        {/* Introduction Sequence Header */}
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs text-pink-300 font-sans tracking-widest uppercase border border-pink-400/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>The Emotional Centerpiece</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-2"
          >
            <p className="font-serif italic text-xl sm:text-2xl text-pink-300/80 font-light">
              &ldquo;Okay...&rdquo;
            </p>
            <p className="font-serif italic text-2xl sm:text-3xl text-pink-200/90 font-light">
              &ldquo;This one is actually serious.&rdquo;
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-pink-50 tracking-tight pt-2">
              A letter for Ashley.
            </h2>
          </motion.div>
        </div>

        {/* Digital Cream Paper Letter Container */}
        <motion.article
          initial={{ opacity: 0, y: 35, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-2xl mx-auto bg-[#fffdfa] text-pink-950 rounded-3xl p-8 sm:p-14 shadow-2xl shadow-pink-950/80 border border-pink-200/60 backdrop-blur-md select-text select-all-text space-y-8"
        >
          {/* Subtle Corner Stamps / Decorative Ribbons */}
          <div className="absolute top-6 right-6 flex items-center gap-1.5 text-pink-400/60 font-cursive text-sm">
            <Heart className="w-4 h-4 fill-pink-300 text-pink-400" />
            <span>For Ashley</span>
          </div>

          {/* Letter Salutation */}
          <div className="space-y-2">
            <h3 className="font-cursive text-3xl sm:text-4xl text-pink-950 font-bold tracking-wide">
              {letter.salutation}
            </h3>
            {letter.opening && (
              <p className="font-serif italic text-base sm:text-lg text-pink-900/90 leading-relaxed">
                {letter.opening}
              </p>
            )}
          </div>

          {/* Progressive Paragraph Reveals */}
          <div className="space-y-6 font-serif text-base sm:text-lg text-pink-950/90 leading-relaxed">
            {letter.paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 15 }}
                whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Letter Closing & Emphasized Final Line */}
          <div className="pt-6 border-t border-pink-200/80 space-y-4">
            <p className="font-serif italic text-base text-pink-900/80">
              {letter.closing}
            </p>

            <motion.p
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="font-cursive text-2xl sm:text-3xl text-rose-700 font-bold tracking-wide drop-shadow-sm"
            >
              {letter.signOff}
            </motion.p>
          </div>
        </motion.article>

        {/* Transition prompt toward next section */}
        <div className="text-center pt-6 space-y-2">
          <p className="text-xs font-sans uppercase tracking-widest text-pink-300/60">
            Scroll down to make a birthday wish &darr;
          </p>
        </div>
      </div>
    </section>
  );
}
