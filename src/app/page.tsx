"use client";

import { useState } from "react";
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

export default function Home() {
  const [hasOpened, setHasOpened] = useState(false);
  const [activeStage, setActiveStage] = useState(1);
  const [lightboxState, setLightboxState] = useState<{
    src: string | null;
    caption?: string;
  }>({ src: null });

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
          {/* Top Subtle Progress Indicator: ♡ 01 / 09 */}
          <NavigationBar currentStage={activeStage} totalStages={9} />

          {/* Floating Audio Controller */}
          <AudioPlayer
            src={birthdayData.audio.src}
            title={birthdayData.audio.title}
            artist={birthdayData.audio.artist}
          />

          {/* Phase 4B: Relationship Story Timeline */}
          <RelationshipTimeline
            items={birthdayData.relationshipTimeline}
            onPhotoClick={(src, caption) => setLightboxState({ src, caption })}
            onActiveStageChange={(stageIdx) => setActiveStage(stageIdx)}
          />

          {/* Phase 4C: 19 Things About Ashley Interactive Cards */}
          <NineteenThings items={birthdayData.nineteenThings} />

          {/* Phase 4D: Interactive Memory Scrapbook */}
          <MemoryScrapbook items={birthdayData.memories} />

          {/* Phase 4E: Interactive Digital Surprises Gift Wall */}
          <DigitalSurprises surprises={birthdayData.surprises} />

          {/* Phase 4F: Emotional Birthday Letter */}
          <BirthdayLetterComponent letter={birthdayData.letter} />

          {/* Phase 4G: Make a Wish 19-Candle Birthday Cake */}
          <BirthdayCakeWish
            name={birthdayData.name}
            age={birthdayData.age}
            finalMessage={birthdayData.finalSection.line4}
          />

          {/* Phase 4H: Final Reveal & Special Footer */}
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
