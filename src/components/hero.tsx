"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SITE } from "@/data/story";
import { Lights } from "./lights";
import { Dust } from "./dust";

const FRAMES = [
  { src: "/media/p-1218_1629.jpg", rot: -6, cls: "left-0 top-10 w-[46%]" },
  { src: "/media/p-1120_1412.jpg", rot: 4, cls: "right-0 top-0 w-[46%]" },
  { src: "/media/p-0826_1320.jpg", rot: -2, cls: "left-[24%] bottom-0 w-[50%]" },
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,#4a2e1c_0%,#17100b_60%)]">
      <Lights />
      <Dust />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-6 pb-16 pt-28 md:grid-cols-[1.1fr_0.9fr] md:px-10">
        <div>
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">
            Christmas · New Year · 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.9 }}
            className="font-display mt-5 text-[clamp(3rem,9vw,6.5rem)] font-medium leading-[0.98] tracking-tight"
          >
            This is us,
            <br />
            <em className="bg-gradient-to-r from-gold via-spice to-gold bg-clip-text pr-2 font-normal text-transparent">down the line.</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 max-w-md text-lg text-parchment/75"
          >
            For {SITE.name}. {SITE.subtitle}
          </motion.p>
          <motion.a
            href="#story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-9 inline-flex items-center gap-3 rounded-full border border-gold/50 px-7 py-3 text-sm font-medium tracking-wide text-gold transition-colors hover:bg-gold hover:text-espresso"
          >
            Begin on July 1st <span aria-hidden="true">↓</span>
          </motion.a>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm md:max-w-none">
          {FRAMES.map((f, i) => (
            <motion.div
              key={f.src}
              initial={{ opacity: 0, y: 24, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: f.rot }}
              transition={{ delay: 0.3 + i * 0.18, duration: 0.9 }}
              className={`absolute ${f.cls} overflow-hidden rounded-t-[999px] rounded-b-md border-[6px] border-parchment bg-parchment shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)]`}
            >
              <div className="relative aspect-[3/4]">
                <Image src={f.src} alt="" fill sizes="(min-width:768px) 22vw, 40vw" className="object-cover" priority />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
