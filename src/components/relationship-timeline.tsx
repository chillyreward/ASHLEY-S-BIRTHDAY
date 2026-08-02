"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import { TimelineItem } from "@/data/birthday";
import { Sparkles, MapPin, Calendar, Quote, Heart, X, Maximize2 } from "lucide-react";
import { fadeUp } from "@/lib/animation";

interface RelationshipTimelineProps {
  items: TimelineItem[];
  onPhotoClick: (src: string, caption?: string) => void;
  onActiveStageChange?: (stageIndex: number) => void;
}

export function RelationshipTimeline({
  items,
  onPhotoClick,
  onActiveStageChange,
}: RelationshipTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [expandedItem, setExpandedItem] = useState<TimelineItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Evolving background pink shades on scroll
  const backgroundGradient = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      "linear-gradient(to bottom, #2a081a, #380724)",
      "linear-gradient(to bottom, #380724, #4a0419)",
      "linear-gradient(to bottom, #4a0419, #540726)",
      "linear-gradient(to bottom, #540726, #701a3c)",
      "linear-gradient(to bottom, #701a3c, #831843)",
    ]
  );

  return (
    <motion.section
      id="story-timeline"
      ref={containerRef}
      style={{ background: backgroundGradient }}
      className="relative w-full py-24 px-4 sm:px-8 text-pink-50 transition-colors duration-700 overflow-hidden"
    >
      {/* Background Film Grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-40 z-10" />

      {/* Ambient Pink Glow Orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-pink-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-32 right-1/4 w-[32rem] h-[32rem] rounded-full bg-rose-600/10 blur-[150px] pointer-events-none" />

      {/* Timeline Section Intro Header */}
      <div className="max-w-3xl mx-auto text-center mb-24 relative z-20 space-y-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs text-pink-300 font-sans tracking-widest uppercase border border-pink-400/20"
        >
          <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400 animate-pulse" />
          <span>Look at how we got here</span>
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="font-serif text-3xl sm:text-5xl font-light text-pink-100 italic leading-tight"
        >
          Our Relationship Journey
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="text-pink-200/80 font-sans text-sm sm:text-base max-w-lg mx-auto font-light leading-relaxed"
        >
          Nine chapters documenting the quiet smiles, shared talks, and memories that built our story.
        </motion.p>
      </div>

      {/* Scroll-Driven Timeline Items */}
      <div className="max-w-5xl mx-auto relative z-20">
        {/* Animated Connecting Line */}
        <div className="absolute left-4 sm:left-1/2 top-10 bottom-10 w-0.5 bg-gradient-to-b from-pink-500/40 via-rose-400/60 to-pink-300/40 transform -translate-x-1/2 hidden sm:block" />

        <div className="space-y-28 sm:space-y-36">
          {items.map((item, idx) => (
            <TimelineEntry
              key={item.id}
              item={item}
              index={idx}
              isEven={idx % 2 === 0}
              shouldReduceMotion={shouldReduceMotion}
              onPhotoClick={onPhotoClick}
              onExpand={(itemToExpand) => setExpandedItem(itemToExpand)}
              onInView={(stageIdx) => onActiveStageChange?.(stageIdx)}
            />
          ))}
        </div>
      </div>

      {/* Transition at the end of Timeline */}
      <div className="mt-36 text-center relative z-20 max-w-xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 flex flex-col items-center"
        >
          <p className="font-serif italic text-2xl sm:text-3xl text-pink-300/90 font-light">
            &ldquo;Somehow, we got here.&rdquo;
          </p>

          <p className="font-serif text-3xl sm:text-5xl text-pink-50 font-normal tracking-tight pt-2">
            &ldquo;And you&apos;re 19.&rdquo;
          </p>

          <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-pink-400 to-transparent mt-6" />
        </motion.div>
      </div>

      {/* Expanded Memory Modal */}
      <AnimatePresence>
        {expandedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full glass-panel rounded-3xl p-6 sm:p-8 border border-pink-300/30 shadow-2xl shadow-pink-950/80 cursor-default space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setExpandedItem(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 transition-colors focus:outline-none"
                aria-label="Close chapter detail"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs text-pink-300 font-sans uppercase tracking-widest">
                <span className="px-2.5 py-1 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-200">
                  {expandedItem.stage}
                </span>
                {expandedItem.tag && <span>&bull; {expandedItem.tag}</span>}
              </div>

              {expandedItem.image && (
                <div
                  className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden cursor-pointer group"
                  onClick={() => onPhotoClick(expandedItem.image!, expandedItem.title)}
                >
                  <Image
                    src={expandedItem.image}
                    alt={expandedItem.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 700px"
                  />
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs text-pink-200 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View photo</span>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <h3 className="font-serif text-2xl sm:text-3xl text-pink-50 font-medium">
                  {expandedItem.title}
                </h3>

                <div className="flex flex-wrap items-center gap-4 text-xs text-pink-300/80 font-sans">
                  {expandedItem.date && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-pink-400" />
                      {expandedItem.date}
                    </span>
                  )}
                  {expandedItem.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />
                      {expandedItem.location}
                    </span>
                  )}
                </div>

                <p className="text-pink-100/90 text-sm sm:text-base font-sans font-light leading-relaxed pt-2">
                  {expandedItem.description}
                </p>

                {expandedItem.quote && (
                  <div className="pt-4 border-t border-pink-400/20 flex items-start gap-3">
                    <Quote className="w-4 h-4 text-pink-400 shrink-0 mt-1 rotate-180" />
                    <p className="font-serif italic text-sm text-pink-200/90 leading-relaxed">
                      &ldquo;{expandedItem.quote}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

interface TimelineEntryProps {
  item: TimelineItem;
  index: number;
  isEven: boolean;
  shouldReduceMotion: boolean | null;
  onPhotoClick: (src: string, caption?: string) => void;
  onExpand: (item: TimelineItem) => void;
  onInView: (index: number) => void;
}

function TimelineEntry({
  item,
  index,
  isEven,
  shouldReduceMotion,
  onPhotoClick,
  onExpand,
  onInView,
}: TimelineEntryProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [35, -35]
  );

  const rotationAngle = shouldReduceMotion ? 0 : index % 2 === 0 ? -2 : 2;

  return (
    <motion.div
      ref={cardRef}
      onViewportEnter={() => onInView(index + 1)}
      viewport={{ margin: "-30% 0px -40% 0px" }}
      className={`relative flex flex-col ${
        isEven ? "sm:flex-row" : "sm:flex-row-reverse"
      } items-center gap-8 sm:gap-14`}
    >
      {/* Photo Column */}
      <motion.div style={{ y: imageY }} className="w-full sm:w-1/2 flex justify-center">
        {item.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
            whileInView={{ opacity: 1, scale: 1, rotate: rotationAngle }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            whileHover={shouldReduceMotion ? {} : { scale: 1.03, rotate: 0 }}
            className="group relative cursor-pointer p-3 bg-pink-100/90 rounded-2xl shadow-2xl shadow-pink-950/60 border border-pink-200/50 backdrop-blur-md max-w-sm w-full"
            onClick={() => {
              onPhotoClick(item.image!, item.title);
            }}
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
                <span>Enlarge photo</span>
              </div>
            </div>

            <div className="pt-3 pb-1 px-2 flex items-center justify-between">
              <span className="font-cursive text-pink-950 text-base font-bold">{item.stage}</span>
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
      <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-pink-500 border-4 border-pink-950 shadow-lg shadow-pink-500/50 flex items-center justify-center text-[11px] font-bold text-white font-sans hidden sm:flex z-20">
        {index + 1}
      </div>

      {/* Card Content Column */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => onExpand(item)}
        className="w-full sm:w-1/2 glass-panel p-6 sm:p-8 rounded-3xl border border-pink-300/20 space-y-4 shadow-xl shadow-pink-950/40 cursor-pointer group hover:border-pink-300/40 transition-colors"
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

        <h3 className="font-serif text-2xl sm:text-3xl text-pink-100 font-medium leading-snug group-hover:text-white transition-colors">
          {item.title}
        </h3>

        <p className="text-pink-200/90 text-sm sm:text-base font-sans font-light leading-relaxed line-clamp-3">
          {item.description}
        </p>

        {item.quote && (
          <div className="pt-3 border-t border-pink-400/20 flex items-start gap-2.5">
            <Quote className="w-4 h-4 text-pink-400 shrink-0 mt-1 rotate-180" />
            <p className="font-serif italic text-sm text-pink-300/90 leading-relaxed line-clamp-2">
              &ldquo;{item.quote}&rdquo;
            </p>
          </div>
        )}

        <div className="pt-2 text-xs font-sans text-pink-300/70 group-hover:text-pink-200 flex items-center gap-1">
          <span>Read memory</span>
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
