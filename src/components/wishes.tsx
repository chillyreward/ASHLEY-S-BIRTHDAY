"use client";

import { motion } from "motion/react";
import { WISHES } from "@/data/story";

export function Wishes() {
  return (
    <section className="bg-parchment py-20 text-espresso md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="eyebrow !text-cranberry">Dec 25</p>
        <h2 className="font-display mt-3 max-w-2xl text-4xl leading-tight md:text-6xl">
          Merry Christmas. <em className="text-cranberry">Here&apos;s what I wish you.</em>
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WISHES.map((w, i) => (
            <motion.div
              key={w.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-walnut/20 bg-linen/60 p-6"
            >
              <p className="font-display text-3xl italic text-cranberry">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-display mt-3 text-2xl font-semibold leading-snug">{w.title}</h3>
              <p className="mt-2 text-[15px] text-walnut">{w.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
