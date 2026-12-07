"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { GsapStagger } from "@/components/HomeMotion";

const CURVED_ITEMS = [
  {
    id: "curve-1",
    title: "Defence Colony Garden Court",
    category: "Residential",
    location: "Defence Colony",
    image: "/images/projects/defence-colony.jpg",
    offsetClass: "lg:translate-y-6"
  },
  {
    id: "curve-2",
    title: "Golf Course Penthouse",
    category: "Interiors",
    location: "Gurugram",
    image: "/images/projects/gcr-penthouse.jpg",
    offsetClass: "lg:-translate-y-4"
  },
  {
    id: "curve-3",
    title: "Aravalli Ridge Villa",
    category: "Architecture",
    location: "New Delhi",
    image: "/images/projects/aravalli-greens-residence.jpg",
    offsetClass: "lg:-translate-y-10"
  },
  {
    id: "curve-4",
    title: "Greater Kailash Pool Pavilion",
    category: "Architecture",
    location: "Greater Kailash II",
    image: "/images/projects/greater-kailash-villa.jpg",
    offsetClass: "lg:-translate-y-4"
  },
  {
    id: "curve-5",
    title: "Lodhi Heritage Library",
    category: "Restoration",
    location: "Lodhi Estate",
    image: "/images/projects/lodhi-estate.jpg",
    offsetClass: "lg:translate-y-6"
  }
];

export default function CurvedGalleryStrip() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      className="section-padding bg-[#FAF8F5] border-y border-stone-200/80 overflow-hidden"
      aria-labelledby="curved-gallery-heading"
    >
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9c7a4d]">
              <span className="w-6 h-px bg-[#9c7a4d]" />
              Curated Spatial Gallery
            </span>
            <h2 id="curved-gallery-heading" className="heading-2 mt-3">
              Arched Horizons &amp; Tactile Interiors
            </h2>
          </div>
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-stone-900 hover:text-terracotta-600 transition-colors self-start md:self-auto"
          >
            <span>Explore Full Archive</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Aurevo Curved / Arched 5-Column Silhouette Strip */}
        <GsapStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5 items-center pb-8">
          {CURVED_ITEMS.map((item, idx) => {
            const isDimmed = hoveredId !== null && hoveredId !== item.id;
            return (
              <div
                key={item.id}
                data-gsap-item
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`transition-all duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${item.offsetClass} ${
                  isDimmed ? "lg:opacity-65 lg:scale-[0.97]" : "opacity-100"
                }`}
              >
                <Link
                  href="/gallery"
                  className="group block relative aspect-[3/4.2] rounded-t-[160px] rounded-b-2xl overflow-hidden border border-stone-200/90 bg-stone-100 shadow-[0_20px_50px_-24px_rgba(24,22,21,0.22)] hover:shadow-[0_28px_65px_-20px_rgba(24,22,21,0.32)] transition-all duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
                >
                  <Image
                    src={item.image}
                    alt={`${item.title} in ${item.location}`}
                    fill
                    unoptimized
                    className="object-cover img-hover-smooth"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-900/15 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
                    aria-hidden="true"
                  />
                  <span className="absolute top-5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-white/85 backdrop-blur-md text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    0{idx + 1}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white text-center">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e6c28f] mb-1">
                      {item.category} · {item.location}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </div>
            );
          })}
        </GsapStagger>
      </div>
    </section>
  );
}
