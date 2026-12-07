"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import ScrollReveal from "@/components/ScrollReveal";
import { categories, getProjectsByCategory } from "@/data/projects";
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

export default function ClientProjects() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");
  const validIds = categories.map((c) => c.id);
  const fallbackCategory = urlCategory && validIds.includes(urlCategory) ? urlCategory : "all";

  const [selection, setSelection] = useState({ url: urlCategory, category: null });
  const activeCategory =
    selection.url === urlCategory && selection.category
      ? selection.category
      : fallbackCategory;

  const gridRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const setActiveCategory = (catId) => {
    setSelection({ url: urlCategory, category: catId });
  };

  const filteredProjects = getProjectsByCategory(activeCategory);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion) return;

    const cards = el.querySelectorAll("[data-project-card]");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform"
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory, prefersReducedMotion]);

  return (
    <>
      <section className="py-20 sm:py-24 lg:py-28 bg-white" aria-labelledby="filter-heading">
        <div className="container-main">
          {/* Header + Category Tabs Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-12 border-b border-stone-200/80">
            <div>
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 mb-3">
                <span className="w-8 h-px bg-stone-300" />
                Portfolio Index
              </span>
              <h2
                id="filter-heading"
                className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.12] text-stone-900"
              >
                Creative Projects That Define Our Style
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Project categories"
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  aria-controls={`panel-${cat.id}`}
                  id={`tab-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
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
            <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {filteredProjects.map((project, index) => (
                <div key={project.slug} data-project-card>
                  <Link href={`/projects/${project.slug}`} className="group block">
                    <div className="relative aspect-[4/3.6] rounded-[2px] overflow-hidden bg-stone-100 mb-4">
                      <Image
                        src={project.thumbnail}
                        alt={`${project.name} — ${project.category} in ${project.location}`}
                        fill
                        priority={index < 3}
                        unoptimized
                        className="object-cover img-hover-smooth"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-stone-950/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
                        aria-hidden="true"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                        {project.featured && (
                          <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest bg-[#2C241E] text-white rounded-[2px]">
                            Featured
                          </span>
                        )}
                        {project.status !== "Completed" && (
                          <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest bg-white/90 text-stone-900 rounded-[2px]">
                            {project.status}
                          </span>
                        )}
                      </div>
                      <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-white/92 text-stone-900 rounded-[2px]">
                        {project.category}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-sans text-lg font-semibold text-stone-900 group-hover:text-terracotta-600 transition-colors duration-400">
                        {project.name}
                      </h3>
                      <span className="text-xs font-medium text-stone-400 flex-shrink-0">
                        {project.area}
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <ScrollReveal className="text-center py-12">
                <p className="body-base text-stone-500">No projects found in this category.</p>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* Full-Bleed CTA Banner matching Home Standard */}
      <section
        className="relative py-24 sm:py-32 overflow-hidden bg-[#261F1A]"
        aria-labelledby="cta-heading"
      >
        <Image
          src="/images/banners/cta-twilight-banner.jpg"
          alt="Aravalli Greens twilight architectural backdrop"
          fill
          unoptimized
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-[#1F1915]/70" aria-hidden="true" />

        <div className="relative z-10 container-main text-center">
          <ScrollReveal className="max-w-xl mx-auto">
            <h2
              id="cta-heading"
              className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.1] text-white mb-4"
            >
              Ready to Discuss Your Project?
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
              Whether it&apos;s a private residence, interior renovation, or real estate development
              — we&apos;d love to hear about your vision.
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
    </>
  );
}
