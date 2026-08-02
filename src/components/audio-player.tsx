"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";
import { useAudio } from "@/hooks/use-audio";

interface AudioPlayerProps {
  src: string;
  title: string;
  artist: string;
}

export function AudioPlayer({ src, title, artist }: AudioPlayerProps) {
  const { isPlaying, isMuted, hasError, togglePlay, toggleMute } = useAudio(src);
  const [isExpanded, setIsExpanded] = useState(false);

  // If audio file has an error or is unavailable, hide control elegantly
  if (hasError) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bottom-safe right-safe z-50 flex items-center gap-2 pointer-events-auto select-none">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, x: 15, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 15, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="glass-panel rounded-full px-3.5 py-2 flex items-center gap-2.5 text-xs text-pink-100 border border-pink-400/30 shadow-lg shadow-pink-950/60"
          >
            <span className={`text-pink-300 font-serif text-sm font-bold ${isPlaying ? "animate-pulse" : ""}`}>
              &#9835;
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-pink-100 truncate max-w-[90px] sm:max-w-[120px]">{title}</span>
              <span className="text-[10px] text-pink-300/70 truncate max-w-[90px] sm:max-w-[120px]">{artist}</span>
            </div>
            <button
              onClick={toggleMute}
              className="p-1 hover:text-pink-200 transition-colors text-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-300 rounded"
              aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => {
          if (!isPlaying && !isExpanded) {
            togglePlay();
            setIsExpanded(true);
          } else {
            setIsExpanded(!isExpanded);
          }
        }}
        focus-visible="ring-2 ring-pink-300 outline-none"
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="relative group w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-pink-500/90 to-rose-600/90 text-white shadow-xl shadow-pink-950/50 border border-pink-300/40 backdrop-blur-md flex items-center justify-center cursor-pointer min-h-[44px] min-w-[44px]"
      >
        {isPlaying && (
          <span className="absolute inset-0 rounded-full bg-pink-400/30 animate-ping pointer-events-none" />
        )}
        <div className="relative z-10 flex items-center justify-center">
          {isPlaying ? (
            <Pause className="w-4 h-4 text-white" />
          ) : isExpanded ? (
            <Play className="w-4 h-4 text-white ml-0.5" />
          ) : (
            <span className="font-serif text-lg font-bold text-white group-hover:rotate-12 transition-transform">
              &#9835;
            </span>
          )}
        </div>
      </motion.button>
    </div>
  );
}
