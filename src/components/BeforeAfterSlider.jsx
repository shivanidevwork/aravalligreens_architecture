"use client";

import { useState, useRef } from "react";
import Image from "next/image";

export default function BeforeAfterSlider({
  beforeImage = "/projects/aravalli-greens-residence/hero.svg",
  afterImage = "/images/projects/aravalli-greens-residence.jpg",
  beforeLabel = "Architectural Blueprint",
  afterLabel = "Built Residence",
  title = "From Architectural Elevation to Built Reality",
  subtitle = "Drag the handle across the frame to compare our studio drafting study with the completed sunlit sandstone and courtyard residence."
}) {
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const wrapRef = useRef(null);

  const updateFromClientX = (clientX) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e) => {
    setIsDragging(true);
    updateFromClientX(e.clientX);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left Narrative & Controls */}
      <div className="lg:col-span-4 space-y-6">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EFEA] border border-stone-300/70 text-[#9c7a4d] text-xs font-semibold uppercase tracking-[0.2em]">
          Transformation Study
        </span>
        <h2 className="heading-2 text-stone-900">{title}</h2>
        <p className="body-base text-stone-600">{subtitle}</p>

        {/* Quick Split Presets */}
        <div className="space-y-3 pt-2">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
            Comparison Split · {Math.round(position)}%
          </span>
          <div className="inline-flex p-1 rounded-full bg-[#F3EFEA] border border-stone-200">
            {[
              { label: "Before", val: 12 },
              { label: "50 / 50", val: 50 },
              { label: "After", val: 88 }
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPosition(preset.val)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  Math.abs(position - preset.val) < 8
                    ? "bg-stone-900 text-white shadow-xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-200/80 text-xs">
          <div>
            <span className="block font-semibold text-stone-900">Phase 01 Blueprint</span>
            <span className="text-stone-500">Topographic massing &amp; elevation</span>
          </div>
          <div>
            <span className="block font-semibold text-terracotta-600">Phase 04 Handover</span>
            <span className="text-stone-500">Sandstone, louvers &amp; water court</span>
          </div>
        </div>
      </div>

      {/* Right Interactive Split Viewport */}
      <div className="lg:col-span-8">
        <div
          ref={wrapRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="slider"
          aria-label="Before and after architectural renovation comparison"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden border border-stone-200/90 shadow-[0_28px_70px_-28px_rgba(24,22,21,0.28)] select-none touch-pan-y cursor-ew-resize focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 bg-stone-200"
        >
          {/* After Image (Full Background) */}
          <Image
            src={afterImage}
            alt="Completed luxury interior architecture with teak paneling and marble flooring"
            fill
            unoptimized
            className="object-cover pointer-events-none"
          />

          {/* Before Image (Clipped Left Region) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src={beforeImage}
              alt="Raw concrete and brick structural shell prior to interior fit-out"
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          {/* Corner Labels */}
          <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-stone-950/75 backdrop-blur-md text-[11px] font-semibold uppercase tracking-widest text-white border border-white/20 pointer-events-none">
            {beforeLabel}
          </span>
          <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-emerald-700/85 backdrop-blur-md text-[11px] font-semibold uppercase tracking-widest text-white border border-white/20 pointer-events-none">
            {afterLabel}
          </span>

          {/* Split Divider Line & Handle */}
          <div
            className="absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_16px_rgba(0,0,0,0.45)] pointer-events-none"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-stone-900 shadow-lg border border-stone-200 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 9l-3 3 3 3m8-6l3 3-3 3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
