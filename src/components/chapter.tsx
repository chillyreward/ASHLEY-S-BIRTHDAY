"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import type { Chapter } from "@/data/story";
import { cn } from "@/lib/utils";

function Clip({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" className="h-full w-full object-cover" />
  );
}

export function ChapterBlock({ c, index }: { c: Chapter; index: number }) {
  const flip = index % 2 === 1;

  if (c.kind === "start") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto max-w-xl py-10 text-center"
      >
        <p className="eyebrow">Chapter one</p>
        <p className="font-display mt-4 text-[clamp(4.5rem,16vw,9rem)] font-medium italic leading-none text-gold">01.07</p>
        <h3 className="font-display mt-3 text-3xl md:text-4xl">{c.title}</h3>
        <p className="mx-auto mt-4 max-w-sm text-parchment/70">{c.text}</p>
      </motion.div>
    );
  }

  const photos = c.media?.photos ?? [];
  const video = c.media?.video;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="grid items-center gap-8 md:grid-cols-2 md:gap-14"
    >
      <div className={cn(flip && "md:order-2")}>
        <p className="eyebrow">{c.month}</p>
        <p className="font-display mt-2 text-6xl font-medium italic leading-none text-gold md:text-7xl">{c.date}</p>
        <h3 className="font-display mt-5 text-3xl leading-tight md:text-4xl">{c.title}</h3>
        <p className="mt-4 max-w-md text-parchment/75">{c.text}</p>
      </div>

      <div className={cn("grid grid-cols-6 gap-2.5", flip && "md:order-1")}>
        {photos.map((src, i) => (
          <div
            key={src}
            className={cn(
              "relative overflow-hidden rounded-xl bg-bark",
              i === 0 ? "col-span-6 aspect-[4/3]" : photos.length === 2 ? "col-span-3 aspect-[3/4]" : "col-span-2 aspect-[3/4]",
              i === 0 && "rounded-t-[40px]",
            )}
          >
            <Image src={src} alt="" fill sizes="(min-width:768px) 28vw, 90vw" className="object-cover" />
          </div>
        ))}
        {video && (
          <div className="col-span-6 aspect-[16/10] overflow-hidden rounded-xl bg-bark ring-1 ring-gold/30">
            <Clip src={video.src} poster={video.poster} />
          </div>
        )}
      </div>
    </motion.article>
  );
}
