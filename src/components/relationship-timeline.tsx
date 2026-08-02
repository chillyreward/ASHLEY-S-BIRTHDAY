"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { TimelineItem } from "@/data/birthday";
import { Sparkles, MapPin, Calendar, Quote, Heart } from "lucide-react";
import { fadeUp } from "@/lib/animation";

interface RelationshipTimelineProps {
  items: TimelineItem[];
  onPhotoClick: (src: string) => void;
}

export function RelationshipTimeline({ items, onPhotoClick }: RelationshipTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // Background subtle color gradient shift through pink shades as user scrolls
  const backgroundGradient = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      "linear-gradient(to bottom, #2d0b1e, #3b0726)",
      "linear-gradient(to bottom, #3b0726, #4c0519)",
      "linear-gradient(to bottom, #4c0519, #500724)",
      "linear-gradient(to bottom, #500724, #701a3c)",
      "linear-gradient(to bottom, #701a3c, #831843)",
    ]
  );

  return (
    <motion.section
      id="timeline"
      ref={containerRef}
      style={{ background: backgroundGradient }}
      className="relative w-full py-28 px-4 sm:px-8 text-pink-50 transition-colors duration-700 overflow-hidden"
    >
      {/* Background Film Grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-50" />

      {/* Floating Ambient Glowing Blobs */}
      <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-pink-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[30rem] h-[30rem] rounded-full bg-rose-600/10 blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-4xl mx-auto text-center mb-24 relative z-10 space-y-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs text-pink-300 font-sans tracking-widest uppercase"
        >
          <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400" />
          Our Journey Together
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="font-serif text-3xl sm:text-5xl font-light text-pink-100 italic"
        >
          How Our Relationship Grew
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-pink-200/80 font-sans text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed"
        >
          Nine special chapters documenting every step, laugh, and memory along the way to your 19th birthday.
        </motion.p>
      </div>

      {/* Timeline Container */}
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Central Connecting Progress Line */}
        <div className="absolute left-4 sm:left-1/2 top-10 bottom-10 w-0.5 bg-gradient-to-b from-pink-500/30 via-rose-400/50 to-pink-300/30 transform -translate-x-1/2 hidden sm:block" />

        <div className="space-y-24 sm:space-y-36">
          {items.map((item, idx) => (
            <TimelineCard
              key={item.id}
              item={item}
              index={idx}
              isEven={idx % 2 === 0}
              onPhotoClick={onPhotoClick}
            />
          ))}
        </div>
      </div>

      {/* Timeline Footer Transition Prompt */}
      <div className="mt-32 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex flex-col items-center gap-3"
        >
          <span className="font-cursive text-2xl text-pink-300">&ldquo;There&apos;s more...&rdquo;</span>
          <span className="text-xs font-sans tracking-widest text-pink-200/60 uppercase">
            Scroll down to discover what I noticed about you
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}

interface TimelineCardProps {
  item: TimelineItem;
  index: number;
  isEven: boolean;
  onPhotoClick: (src: string) => void;
}

function TimelineCard({ item, index, isEven, onPhotoClick }: TimelineCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Parallax offsets for subtle depth variation on scroll
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const textY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  // Subtle polaroid rotation angle (-3deg to 3deg)
  const rotationAngle = index % 2 === 0 ? -2.5 : 2.5;

  return (
    <div
      ref={cardRef}
      className={`relative flex flex-col ${
        isEven ? "sm:flex-row" : "sm:flex-row-reverse"
      } items-center gap-8 sm:gap-16`}
    >
      {/* Photo Column */}
      <motion.div style={{ y: imageY }} className="w-full sm:w-1/2 flex justify-center">
        {item.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
            whileInView={{ opacity: 1, scale: 1, rotate: rotationAngle }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            whileHover={{ scale: 1.03, rotate: 0 }}
            onClick={() => onPhotoClick(item.image!)}
            className="group relative cursor-pointer p-3 bg-pink-100/90 rounded-2xl shadow-2xl shadow-pink-950/60 border border-pink-200/50 backdrop-blur-md max-w-sm w-full"
          >
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-pink-900/30">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 640px) 100vw, 400px"
              />
              <div className="absolute inset-0 bg-pink-900/10 group-hover:bg-transparent transition-colors" />

              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] text-pink-200 font-sans tracking-wide flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Sparkles className="w-3 h-3 text-pink-400" />
                <span>Look at this</span>
              </div>
            </div>

            <div className="pt-3 pb-1 px-2 flex items-center justify-between">
              <span className="font-cursive text-pink-950 text-lg font-bold">{item.stage}</span>
              {item.tag && (
                <span className="text-[10px] uppercase font-sans font-semibold tracking-wider px-2 py-0.5 rounded-full bg-pink-200 text-pink-900">
                  {item.tag}
                </span>
              )}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Node Marker on Center Line */}
      <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-pink-500 border-4 border-pink-950 shadow-lg shadow-pink-500/50 flex items-center justify-center text-[10px] font-bold text-white font-sans hidden sm:flex z-20">
        {index + 1}
      </div>

      {/* Text Content Column */}
      <motion.div
        style={{ y: textY }}
        initial={{ opacity: 0, x: isEven ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full sm:w-1/2 glass-panel p-6 sm:p-8 rounded-3xl border border-pink-300/20 space-y-4 shadow-xl shadow-pink-950/40"
      >
        <div className="flex flex-wrap items-center gap-3 text-xs text-pink-300 font-sans">
          {item.date && (
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-pink-400" />
              {item.date}
            </span>
          )}
          {item.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              {item.location}
            </span>
          )}
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl text-pink-100 font-medium leading-snug">
          {item.title}
        </h3>

        <p className="text-pink-200/90 text-sm sm:text-base font-sans font-light leading-relaxed">
          {item.description}
        </p>

        {item.quote && (
          <div className="pt-3 border-t border-pink-400/20 flex items-start gap-2.5">
            <Quote className="w-4 h-4 text-pink-400 shrink-0 mt-1 rotate-180" />
            <p className="font-serif italic text-sm text-pink-300/90 leading-relaxed">
              &ldquo;{item.quote}&rdquo;
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
