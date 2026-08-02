"use client";

import { useState, useEffect } from "react";
import { birthdayData } from "@/data/birthday";
import { PhotoOpening } from "@/components/photo-opening";
import { NavigationBar } from "@/components/navigation-bar";
import { AudioPlayer } from "@/components/audio-player";
import { RelationshipTimeline } from "@/components/relationship-timeline";
import { NineteenThings } from "@/components/nineteen-things";
import { MemoryScrapbook } from "@/components/memory-scrapbook";
import { DigitalSurprises } from "@/components/digital-surprises";
import { BirthdayLetterComponent } from "@/components/birthday-letter";
import { BirthdayCakeWish } from "@/components/birthday-cake-wish";
import { FinalReveal } from "@/components/final-reveal";
import { PhotoLightbox } from "@/components/photo-lightbox";

const SECTION_IDS = [
  "story-timeline",
  "nineteen-things",
  "memory-scrapbook",
  "digital-surprises",
  "birthday-letter",
  "birthday-wish",
  "final-reveal",
];

export default function Home() {
  const [hasOpened, setHasOpened] = useState(false);
  const [activeStage, setActiveStage] = useState(1);
  const [lightboxState, setLightboxState] = useState<{
    src: string | null;
    caption?: string;
  }>({ src: null });

  // Section Observer for active stage progress indicator (01 / 07)
  useEffect(() => {
    if (!hasOpened) return;

    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id, idx) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveStage(idx + 1);
            }
          });
        },
        { threshold: 0.35 }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [hasOpened]);

  return (
    <main className="relative min-h-screen bg-pink-950 text-pink-50 overflow-x-hidden select-none">
      {!hasOpened ? (
        /* Phase 4A: Cinematic Photo Opening */
        <PhotoOpening
          photo1="/images/ashley-01.jpg"
          photo2="/images/ashley-02.jpg"
          onOpen={() => setHasOpened(true)}
        />
      ) : (
        /* Opened Experience State */
        <div className="relative min-h-screen flex flex-col">
          {/* Top Subtle Progress Indicator: ♡ 01 / 07 */}
          <NavigationBar currentStage={activeStage} totalStages={SECTION_IDS.length} />

          {/* Floating Audio Controller */}
          <AudioPlayer
            src={birthdayData.audio.src}
            title={birthdayData.audio.title}
            artist={birthdayData.audio.artist}
          />

          {/* Section 1: Relationship Story Timeline */}
          <RelationshipTimeline
            items={birthdayData.relationshipTimeline}
            onPhotoClick={(src, caption) => setLightboxState({ src, caption })}
          />

          {/* Section Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-pink-400/20 to-transparent" />

          {/* Section 2: 19 Things About Ashley Interactive Cards */}
          <NineteenThings items={birthdayData.nineteenThings} />

          {/* Section Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-rose-400/20 to-transparent" />

          {/* Section 3: Interactive Memory Scrapbook */}
          <MemoryScrapbook items={birthdayData.memories} />

          {/* Section Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-pink-400/20 to-transparent" />

          {/* Section 4: Interactive Digital Surprises Gift Wall */}
          <DigitalSurprises surprises={birthdayData.surprises} />

          {/* Section Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-rose-400/20 to-transparent" />

          {/* Section 5: Emotional Birthday Letter */}
          <BirthdayLetterComponent letter={birthdayData.letter} />

          {/* Section Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-pink-400/20 to-transparent" />

          {/* Section 6: Make a Wish 19-Candle Birthday Cake */}
          <BirthdayCakeWish
            name={birthdayData.name}
            age={birthdayData.age}
            finalMessage={birthdayData.finalSection.line4}
          />

          {/* Section 7: Final Reveal & Special Footer */}
          <FinalReveal data={birthdayData.finalSection} />

          {/* Interactive Photo Lightbox */}
          <PhotoLightbox
            src={lightboxState.src}
            caption={lightboxState.caption}
            onClose={() => setLightboxState({ src: null })}
          />
        </div>
      )}
    </main>
  );
}
