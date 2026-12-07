"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import ScrollReveal from "@/components/ScrollReveal";
import Lightbox from "@/components/Lightbox";
import { galleryCategories, getGalleryByCategory } from "@/data/gallery";
import { useReducedMotion } from "@/hooks/useMediaQuery";

function CircleArrowIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.5 12h7m0 0l-2.75-2.75M15.5 12l-2.75 2.75"
      />
    </svg>
  );
}

export default function ClientGallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const gridRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems = getGalleryByCategory(activeCategory);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion) return;

    const cards = el.querySelectorAll("[data-gallery-card]");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform"
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory, prefersReducedMotion]);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const prevLightbox = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <>
      <section className="py-20 sm:py-24 lg:py-28 bg-white" aria-labelledby="filter-heading">
        <div className="container-main">
          {/* Header + Filter Tabs Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-12 border-b border-stone-200/80">
            <div>
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 mb-3">
                <span className="w-8 h-px bg-stone-300" />
                Archive Index · {filteredItems.length} Plates
              </span>
              <h2
                id="filter-heading"
                className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.12] text-stone-900"
              >
                Selected Spaces &amp; Material Studies
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Gallery categories"
            >
              {galleryCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  aria-controls={`panel-${cat.id}`}
                  id={`tab-${cat.id}`}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 ${
                    activeCategory === cat.id
                      ? "bg-[#2C241E] text-white"
                      : "bg-[#F7F6F4] text-stone-700 border border-stone-200 hover:border-stone-400"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div
            id={`panel-${activeCategory}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory}`}
          >
            <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
              {filteredItems.map((item, index) => (
                <div key={item.id} data-gallery-card>
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    className="group block w-full text-left focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 rounded-[2px] cursor-pointer"
                    aria-label={`View ${item.title} in lightbox`}
                  >
                    <div className="relative aspect-[4/3.4] rounded-[2px] overflow-hidden bg-stone-100 mb-3.5">
                      <Image
                        src={item.thumbnail || item.image}
                        alt={`${item.title} — ${item.description}`}
                        fill
                        priority={index < 6}
                        unoptimized
                        className="object-cover img-hover-smooth"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
                        aria-hidden="true"
                      />
                      <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-white/92 text-stone-900 rounded-[2px]">
                        {item.category.replace("-", " ")}
                      </span>
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-white opacity-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] translate-y-1 group-hover:translate-y-0 text-xs font-semibold uppercase tracking-wider">                     
                        <span>{String(index + 1).padStart(2, "0")}</span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-sans text-base font-semibold text-stone-900 group-hover:text-terracotta-600 transition-colors truncate">
                        {item.title}
                      </h3>
                      <span className="text-[11px] font-medium text-stone-400 flex-shrink-0">
                        {item.location.split(",")[0]}
                      </span>
                    </div>
                  </button>
                </div>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <ScrollReveal className="text-center py-12">
                <p className="body-base text-stone-500">No images found in this category.</p>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Full-Bleed CTA Banner matching Home / About / Projects Standard */}
      <section
        className="relative py-24 sm:py-32 overflow-hidden bg-[#261F1A]"
        aria-labelledby="gallery-cta-heading"
      >
        <Image
          src="/images/banners/hero-aravalli-banner.jpg"
          alt="Aravalli Greens sunlit living pavilion"
          fill
          unoptimized
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-[#1F1915]/70" aria-hidden="true" />

        <div className="relative z-10 container-main text-center">
          <ScrollReveal className="max-w-xl mx-auto">
            <h2
              id="gallery-cta-heading"
              className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.1] text-white mb-4"
            >
              Envisioning Your Own Space?
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
              Schedule a studio consultation in Hauz Khas Enclave to explore material samples,
              spatial studies, and your project brief.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-semibold text-xs sm:text-sm px-7 py-4 rounded-[2px] shadow-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-xl"
            >
              <span>Request Consultation</span>
              <CircleArrowIcon className="w-4 h-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Lightbox
        isOpen={!!currentItem}
        onClose={closeLightbox}
        onPrev={filteredItems.length > 1 ? prevLightbox : undefined}
        onNext={filteredItems.length > 1 ? nextLightbox : undefined}
        image={currentItem?.image}
        alt={currentItem ? `${currentItem.title} — ${currentItem.description}` : undefined}
        caption={currentItem?.title}
        project={currentItem?.project}
        location={currentItem?.location}
      />
    </>
  );
}
