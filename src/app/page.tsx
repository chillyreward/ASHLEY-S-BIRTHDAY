"use client";

import { useState } from "react";
import { birthdayData } from "@/data/birthday";
import { PhotoOpening } from "@/components/photo-opening";
import { NavigationBar } from "@/components/navigation-bar";
import { AudioPlayer } from "@/components/audio-player";

export default function Home() {
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <main className="relative min-h-screen bg-pink-950 text-pink-50 overflow-x-hidden select-none">
      {!hasOpened ? (
        /* Cinematic Photo Opening */
        <PhotoOpening
          photo1="/images/ashley-01.jpg"
          photo2="/images/ashley-02.jpg"
          onOpen={() => setHasOpened(true)}
        />
      ) : (
        /* Opened Experience State */
        <div className="relative min-h-screen flex flex-col items-center justify-center">
          <NavigationBar currentStage={1} totalStages={9} />

          <AudioPlayer
            src={birthdayData.audio.src}
            title={birthdayData.audio.title}
            artist={birthdayData.audio.artist}
          />

          <div className="relative z-10 max-w-xl px-6 text-center space-y-6 animate-fadeIn">
            <span className="text-rose-400 font-serif text-3xl font-light italic">
              &ldquo;Before you turn 19...&rdquo;
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl text-pink-100 font-light tracking-tight">
              Ashley&apos;s 19th Birthday
            </h1>
            <p className="text-pink-200/80 font-sans text-sm sm:text-base font-light leading-relaxed">
              The story begins...
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
