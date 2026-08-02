"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface UseAudioOptions {
  volume?: number;
  loop?: boolean;
}

export function useAudio(src: string, options: UseAudioOptions = {}) {
  const { volume = 0.5, loop = true } = options;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!src) {
      return;
    }

    const audio = new Audio();
    audio.preload = "none";
    audio.src = src;
    audio.loop = loop;
    audio.volume = volume;
    audioRef.current = audio;

    const handleCanPlay = () => {
      setIsLoaded(true);
      setHasError(false);
    };

    const handleError = () => {
      setHasError(true);
      setIsPlaying(false);
    };

    const handleEnded = () => setIsPlaying(false);

    const handleTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("error", handleError);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      audio.pause();
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audioRef.current = null;
    };
  }, [src, loop, volume]);

  const togglePlay = useCallback(async () => {
    if (!audioRef.current || hasError || !src) return;
    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (err) {
      console.warn("Audio playback interrupted or blocked by browser policy:", err);
      setIsPlaying(false);
    }
  }, [isPlaying, hasError, src]);

  const toggleMute = useCallback(() => {
    if (!audioRef.current || hasError || !src) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  }, [isMuted, hasError, src]);

  return {
    isPlaying,
    isLoaded,
    hasError: !src || hasError,
    isMuted,
    progress,
    togglePlay,
    toggleMute,
  };
}
