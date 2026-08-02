"use client";

import { useState } from "react";
import { birthdayData } from "@/data/birthday";
import { NavigationBar } from "@/components/navigation-bar";
import { AudioPlayer } from "@/components/audio-player";
import { PhotoOpening } from "@/components/photo-opening";
import { RelationshipTimeline } from "@/components/relationship-timeline";
import { PhotoLightbox } from "@/components/photo-lightbox";

export default function Home() {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  return (
    <main className="relative min-h-screen bg-pink-950 text-pink-50 overflow-x-hidden">
      {/* Top Scroll Progress & Header Navigation */}
      <NavigationBar />

      {/* Floating Audio Music Player Controls */}
      <AudioPlayer
        src={birthdayData.audio.src}
        title={birthdayData.audio.title}
        artist={birthdayData.audio.artist}
      />

      {/* 1. Photo Opening Component */}
      <PhotoOpening
        heroImages={birthdayData.heroImages}
        openingPhrases={birthdayData.openingPhrases}
        onPhotoClick={(src) => setSelectedPhoto(src)}
      />

      {/* 2. Relationship Timeline Component */}
      <RelationshipTimeline
        items={birthdayData.relationshipTimeline}
        onPhotoClick={(src) => setSelectedPhoto(src)}
      />

      {/* Photo Lightbox Modal for any photo interaction */}
      <PhotoLightbox
        src={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </main>
  );
}
