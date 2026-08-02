"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Music, Volume2, VolumeX, Pause, Disc } from "lucide-react";
import { useAudio } from "@/hooks/use-audio";

interface AudioPlayerProps {
  src: string;
  title: string;
  artist: string;
}

export function AudioPlayer({ src, title, artist }: AudioPlayerProps) {
  const { isPlaying, isMuted, togglePlay, toggleMute } = useAudio(src);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className="glass-panel rounded-full px-4 py-2 flex items-center gap-3 text-xs text-pink-100 border border-pink-400/30 shadow-lg shadow-pink-900/30"
          >
            <Disc className={`w-4 h-4 text-pink-400 ${isPlaying ? "animate-spin" : ""}`} />
            <div className="flex flex-col">
              <span className="font-semibold text-pink-200 truncate max-w-[120px]">{title}</span>
              <span className="text-[10px] text-pink-300/70 truncate max-w-[120px]">{artist}</span>
            </div>
            <button
              onClick={toggleMute}
              className="p-1 hover:text-pink-300 transition-colors text-pink-400"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          if (!isPlaying && !isExpanded) {
            togglePlay();
            setIsExpanded(true);
          } else {
            setIsExpanded(!isExpanded);
          }
        }}
        className="relative group p-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-xl shadow-pink-600/30 border border-pink-300/40 flex items-center justify-center focus:outline-none"
        aria-label="Audio player"
      >
        {/* Animated pulse ring when playing */}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full bg-pink-400/40 animate-ping" />
        )}
        <div className="relative z-10 flex items-center justify-center">
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Music className="w-5 h-5 text-white group-hover:rotate-12 transition-transform" />
          )}
        </div>
      </motion.button>
    </div>
  );
}
