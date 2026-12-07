"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { TiltCard, SpotlightCard } from "@/components/HomeMotion";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const FILTER_TABS = [
  { id: "all", label: "All Works", activeClass: "bg-gradient-to-r from-stone-900 to-stone-800 text-white" },
  { id: "Residential Architecture", label: "Residential", activeClass: "bg-gradient-to-r from-terracotta-600 to-terracotta-500 text-white" },
  { id: "Interior Design", label: "Interiors", activeClass: "bg-gradient-to-r from-saffron-600 to-amber-500 text-white" },
  { id: "Real Estate Developments", label: "Real Estate", activeClass: "bg-gradient-to-r from-emerald-600 to-teal-600 text-white" }
];

const CATEGORY_THEME = {
  "Residential Architecture": {
    accent: "terracotta",
    pill: "bg-terracotta-50/95 text-terracotta-700 border-terracotta-200",
    hoverTitle: "group-hover:text-terracotta-600",
    borderHover: "hover:border-terracotta-300"
  },
  "Interior Design": {
    accent: "saffron",
    pill: "bg-saffron-50/95 text-saffron-600 border-saffron-200",
    hoverTitle: "group-hover:text-saffron-600",
    borderHover: "hover:border-saffron-300"
  },
  "Real Estate Developments": {
    accent: "emerald",
    pill: "bg-emerald-50/95 text-emerald-700 border-emerald-200",
    hoverTitle: "group-hover:text-emerald-700",
    borderHover: "hover:border-emerald-300"
  }
};

export default function HomePortfolioShowcase({ projects }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const gridRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === "all"
      ? projects.slice(0, 4)
      : projects.filter((p) => p.category === activeCategory).slice(0, 4);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion) return;

    const cards = el.querySelectorAll("[data-portfolio-card]");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform"
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory, prefersReducedMotion]);

  return (
    <div>
      {/* Interactive Filter Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-stone-200/80">
        <div>
          <span className="caption text-emerald-700 font-semibold">Selected Portfolio</span>
          <h3 className="heading-3 mt-1">Recent Commissions Across NCR</h3>
        </div>

        <div
          className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white border border-stone-200/85 shadow-2xs self-start sm:self-auto"
          role="tablist"
          aria-label="Filter homepage projects by discipline"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? `${tab.activeClass} shadow-xs`
                    : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Showcase Grid */}
      <div
        ref={gridRef}
        className={`grid gap-6 lg:gap-7 ${
          filteredProjects.length <= 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-4"
        }`}
      >
        {filteredProjects.map((project, idx) => {
          const theme = CATEGORY_THEME[project.category] || CATEGORY_THEME["Residential Architecture"];
          return (
            <div key={project.slug} data-portfolio-card>
              <TiltCard intensity={5} className="h-full rounded-2xl">
                <SpotlightCard
                  accent={theme.accent}
                  className={`h-full rounded-2xl bg-white border border-stone-200/85 ${theme.borderHover} hover:shadow-[0_22px_50px_-22px_rgba(28,25,23,0.2)] transition-all duration-300`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col h-full focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-inset rounded-2xl"
                  >
                    <div className="relative aspect-[4/3] bg-sand-100 overflow-hidden">
                      <Image
                        src={project.thumbnail}
                        alt={`${project.name} in ${project.location}`}
                        fill
                        unoptimized
                        className="object-cover img-hover-smooth"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-stone-900/65 via-transparent to-transparent opacity-35 group-hover:opacity-80 transition-opacity duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
                        aria-hidden="true"
                      />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-md ${theme.pill}`}
                        >
                          {project.category}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-white/90 backdrop-blur-md border border-white flex items-center justify-center font-serif text-xs font-semibold text-stone-900 shadow-xs">
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <span className="text-[11px] uppercase tracking-wider font-semibold bg-emerald-600/90 px-2 py-0.5 rounded-full">
                          {project.status}
                        </span>
                        <span className="text-[11px] font-semibold bg-stone-900/75 px-2 py-0.5 rounded-full">
                          {project.completionYear}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-1">
                      <h4 className={`font-serif text-lg font-medium text-stone-900 ${theme.hoverTitle} transition-colors`}>
                        {project.name}
                      </h4>
                      <p className="text-xs text-stone-500 mt-1 mb-2.5 truncate">
                        {project.location}
                      </p>
                      <p className="body-sm text-stone-600 line-clamp-2 flex-1">
                        {project.description}
                      </p>
                      <div className="mt-4 pt-3.5 border-t border-stone-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-stone-700">
                        <span>{project.area}</span>
                        <span className={`inline-flex items-center gap-1 ${theme.hoverTitle} transition-colors`}>
                          Explore
                          <svg
                            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </TiltCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}
