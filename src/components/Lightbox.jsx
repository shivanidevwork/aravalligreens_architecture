"use client";

import { useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useIsClient } from "@/hooks/useMediaQuery";

export default function Lightbox({
  isOpen,
  onClose,
  onPrev,
  onNext,
  image,
  alt,
  caption,
  project,
  location
}) {
  const mounted = useIsClient();

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!mounted || !isOpen || !image) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/95 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label={caption || "Image lightbox"}
      onClick={onClose}
    >
      <button
        type="button"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2.5 text-white/80 hover:text-white bg-stone-900/70 hover:bg-stone-900 border border-white/15 transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded-[2px] cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close lightbox"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {onPrev && (
        <button
          type="button"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-3 text-white/80 hover:text-white bg-stone-900/70 hover:bg-stone-900 border border-white/15 transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded-[2px] cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous image"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {onNext && (
        <button
          type="button"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-3 text-white/80 hover:text-white bg-stone-900/70 hover:bg-stone-900 border border-white/15 transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded-[2px] cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next image"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      <div
        className="relative container w-full max-h-[90vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[68vh] sm:h-[74vh] w-full overflow-hidden rounded-[2px] bg-stone-900 border border-white/10">
          <Image
            src={image}
            alt={alt || caption || "Architectural showcase image"}
            fill
            unoptimized
            className="object-contain"
          />
        </div>

        <div className="mt-4 text-center text-white/90">
          {caption && <h3 className="font-sans text-base sm:text-lg font-semibold text-white mb-1">{caption}</h3>}
          {project && (
            <p className="text-xs uppercase tracking-widest text-white/65">
              {project} {location ? `· ${location}` : ""}
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
