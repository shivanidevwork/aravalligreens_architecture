"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";

export default function CreativeProjectsSlider({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const trackRef = useRef(null);
  const indexRef = useRef(0);
  const tweenRef = useRef(null);

  const total = projects.length;
  const extendedProjects = [...projects, ...projects.slice(0, visibleCount)];

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 768) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };

    updateVisible();
    window.addEventListener("resize", updateVisible, { passive: true });
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const animateToIndex = useCallback(
    (targetIdx) => {
      const track = trackRef.current;
      if (!track || total <= 1) return;

      tweenRef.current?.kill();

      // Wrap backwards seamlessly when pressing Prev at index 0
      if (targetIdx < 0) {
        gsap.set(track, { xPercent: -(total * 100) / visibleCount });
        const wrapped = total - 1;
        indexRef.current = wrapped;
        setActiveIndex(wrapped);
        tweenRef.current = gsap.to(track, {
          xPercent: -(wrapped * 100) / visibleCount,
          duration: 1.0,
          ease: "power3.inOut"
        });
        return;
      }

      const displayIdx = targetIdx >= total ? 0 : targetIdx;
      indexRef.current = displayIdx;
      setActiveIndex(displayIdx);

      tweenRef.current = gsap.to(track, {
        xPercent: -(targetIdx * 100) / visibleCount,
        duration: 1.05,
        ease: "power3.inOut",
        onComplete: () => {
          if (targetIdx >= total && trackRef.current) {
            gsap.set(trackRef.current, { xPercent: 0 });
            indexRef.current = 0;
          }
        }
      });
    },
    [total, visibleCount]
  );

  // Keep track aligned when responsive column count changes
  useEffect(() => {
    if (!trackRef.current) return;
    tweenRef.current?.kill();
    gsap.set(trackRef.current, {
      xPercent: -(indexRef.current * 100) / visibleCount
    });
  }, [visibleCount]);

  useEffect(() => {
    if (!isAutoPlaying || total <= 1) return;

    const timer = setInterval(() => {
      animateToIndex(indexRef.current + 1);
    }, 3200);

    return () => {
      clearInterval(timer);
    };
  }, [isAutoPlaying, total, animateToIndex]);

  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const handlePrev = () => {
    animateToIndex(indexRef.current - 1);
  };

  const handleNext = () => {
    animateToIndex(indexRef.current + 1);
  };

  const handleDotClick = (idx) => {
    animateToIndex(idx);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Creative Projects Slider"
    >
      {/* Overflow Viewport */}
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="-mx-3.5 flex will-change-transform"
        >
          {extendedProjects.map((project, idx) => (
            <div
              key={`${project.slug}-${idx}`}
              className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3.5"
            >
              <Link href={`/projects/${project.slug}`} className="group block">
                {/* <div className="flex items-center justify-between text-[11px] font-medium text-stone-500 mb-2.5">
                  <span className="truncate pr-2">{project.location.split(",")[0]}</span>
                  <span>{project.completionYear}</span>
                </div> */}
                <div className="relative aspect-[4/3.6] rounded-[2px] overflow-hidden bg-stone-100 mb-3.5">
                  <Image
                    src={project.thumbnail}
                    alt={`${project.name} in ${project.location}`}
                    fill
                    unoptimized
                    className="object-cover img-hover-smooth"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-stone-950/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-sans text-base font-semibold text-stone-900 group-hover:text-terracotta-600 transition-colors duration-400 truncate">
                    {project.name}
                  </h3>
                  <span className="text-[11px] font-medium text-stone-400 flex-shrink-0">
                    {project.area}
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Slider Navigation & Progress Dots */}
      <div className="mt-10 pt-6 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="group" aria-label="Slide indicators">
          {projects.map((project, idx) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => handleDotClick(idx)}
              aria-label={`Go to ${project.name}`}
              aria-pressed={idx === activeIndex}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-8 bg-stone-900"
                  : "w-2.5 bg-stone-300 hover:bg-stone-400"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-stone-400 mr-2 tabular-nums">
            0{activeIndex + 1} / 0{total}
          </span>
          {/* <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? "Pause auto-play" : "Start auto-play"}
            className="h-10 px-3 rounded-[2px] border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold transition-colors cursor-pointer"
          >
            {isAutoPlaying ? "Pause" : "Play"}
          </button> */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project slide"
            className="w-10 h-10 rounded-[2px] border border-stone-300 bg-white hover:bg-stone-900 hover:text-white hover:border-stone-900 text-stone-800 flex items-center justify-center transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project slide"
            className="w-10 h-10 rounded-[2px] border border-stone-300 bg-white hover:bg-stone-900 hover:text-white hover:border-stone-900 text-stone-800 flex items-center justify-center transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
