"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { X } from "lucide-react";

interface PhotoLightboxProps {
  src: string | null;
  caption?: string;
  onClose: () => void;
}

export function PhotoLightbox({ src, caption, onClose }: PhotoLightboxProps) {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl cursor-zoom-out"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none z-10"
            aria-label="Close photo"
          >
            <X className="w-6 h-6" />
          </button>

          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center cursor-default rounded-2xl overflow-hidden glass-panel p-2 border border-pink-400/20"
          >
            <div className="relative w-full h-full min-h-[400px]">
              <Image
                src={src}
                alt={caption || "Ashley photo"}
                fill
                className="object-contain rounded-lg"
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
              />
            </div>
            {caption && (
              <p className="mt-3 text-center text-sm font-serif italic text-pink-200 px-4 py-2">
                {caption}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
