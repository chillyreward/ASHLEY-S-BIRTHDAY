"use client";

import { motion } from "motion/react";
import { LETTER } from "@/data/story";

export function Letter() {
  return (
    <section className="bg-linen py-20 text-espresso md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="mx-4 max-w-2xl rounded-sm md:mx-auto border border-walnut/25 bg-parchment px-7 py-12 shadow-[0_30px_60px_-30px_rgba(42,26,16,0.5)] md:px-14 md:py-16"
      >
        <p className="eyebrow !text-cranberry">A note</p>
        <p className="font-display mt-6 text-3xl italic">{LETTER.salutation}</p>
        <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-walnut">
          {LETTER.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="font-display mt-8 text-2xl italic text-cranberry">{LETTER.signOff}</p>
      </motion.div>
    </section>
  );
}
