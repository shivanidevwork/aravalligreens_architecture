"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const HERO_SLIDES = [
  {
    id: "architecture",
    anchorWord: "ARCHITECTURE",
    image: "/images/banners/hero-aravalli-banner.jpg",
    alt: "Modern sandstone residence overlooking lush Aravalli greens and reflection pool"
  },
  {
    id: "interiors",
    anchorWord: "INTERIORS",
    image: "/images/projects/gcr-penthouse.jpg",
    alt: "Contemporary luxury interior living room with walnut paneling and panoramic views"
  },
  {
    id: "residences",
    anchorWord: "RESIDENCES",
    image: "/images/banners/studio-courtyard-banner.jpg",
    alt: "Double-height sunlit courtyard pavilion with terracotta brick and reflection pond"
  }
];

export default function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const contentRef = useRef(null);
  const anchorRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = contentRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-hero-reveal]"),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform"
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const el = anchorRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform"
        }
      );
    });

    return () => ctx.revert();
  }, [activeSlide, prefersReducedMotion]);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      className="relative min-h-[88vh] lg:min-h-[94vh] flex flex-col justify-between overflow-hidden pt-28 pb-10 sm:pb-12 lg:pb-14 bg-[#181818]"
      aria-labelledby="hero-heading"
    >
      {/* Full-Bleed Architectural Backdrop Slides */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              idx === activeSlide
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105 pointer-events-none"
            }`}
            aria-hidden={idx !== activeSlide}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              unoptimized
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Clean Directional Contrast Scrims matching Reference Hero */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141414]/82 via-[#141414]/45 to-[#141414]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-transparent to-[#141414]/30"
          aria-hidden="true"
        />
      </div>

      {/* Main Left-Aligned Editorial Block */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-14">
        <div ref={contentRef} className="max-w-xl">
          <h1
            id="hero-heading"
            data-hero-reveal
            className="font-sans text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-bold uppercase tracking-[-0.025em] leading-[1.0] text-white mb-6"
          >
            DESIGNING
            <br />
            HOMES WITH
            <br />
            PURPOSE
          </h1>

          <p
            data-hero-reveal
            className="font-sans text-sm sm:text-base text-white/85 leading-relaxed max-w-md mb-8"
          >
            From interior upgrades to full-home builds, we bring quality craftsmanship, timeless
            design, and your vision to life through expert execution.
          </p>

          <div data-hero-reveal>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-sans font-semibold text-sm px-6 py-4 rounded-[2px] shadow-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-stone-900"
            >
              <span>Start Your Project</span>
              <svg
                className="w-4 h-4 text-stone-900 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 12h7m0 0l-2.75-2.75M15.5 12l-2.75 2.75" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Row: Subtle Slide Indicators Left + Oversized Anchor Word Right */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="flex items-center gap-2.5" role="group" aria-label="Hero background slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show ${slide.anchorWord.toLowerCase()} slide`}
              aria-pressed={idx === activeSlide}
              className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeSlide
                  ? "w-10 bg-white"
                  : "w-4 bg-white/40 hover:bg-white/75"
              }`}
            />
          ))}
        </div>

        <div
          ref={anchorRef}
          className="font-sans text-[clamp(2.4rem,7.2vw,7.4rem)] font-bold uppercase tracking-[-0.02em] leading-[0.88] text-white select-none sm:text-right whitespace-nowrap"
        >
          {currentSlide.anchorWord}
        </div>
      </div>
    </section>
  );
}
