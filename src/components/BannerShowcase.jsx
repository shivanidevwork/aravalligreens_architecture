"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "@/components/Button";
import { MagneticWrap } from "@/components/HomeMotion";
import { useReducedMotion } from "@/hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

export default function BannerShowcase({
  image,
  alt,
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  tags = [],
  tone = "emerald"
}) {
  const sectionRef = useRef(null);
  const imgWrapRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    const imgEl = imgWrapRef.current;
    if (!el || !imgEl || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgEl,
        { yPercent: -6, scale: 1.08 },
        {
          yPercent: 6,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const toneStyles = {
    emerald: {
      overlay: "from-stone-950/85 via-emerald-950/55 to-stone-900/20",
      badge: "bg-emerald-500/25 border-emerald-300/50 text-emerald-100",
      cta: "bg-emerald-500 hover:bg-emerald-400 text-stone-950",
      tagDot: "bg-emerald-400"
    },
    terracotta: {
      overlay: "from-stone-950/85 via-terracotta-950/55 to-stone-900/20",
      badge: "bg-terracotta-500/30 border-terracotta-300/50 text-terracotta-100",
      cta: "bg-terracotta-500 hover:bg-terracotta-400 text-white",
      tagDot: "bg-saffron-400"
    }
  };

  const styles = toneStyles[tone] || toneStyles.emerald;

  return (
    <section
      ref={sectionRef}
      className="py-10 sm:py-14 bg-white"
      aria-label={title}
    >
      <div className="container-main">
        <div className="relative rounded-3xl overflow-hidden border border-stone-200/90 shadow-[0_30px_80px_-28px_rgba(28,25,23,0.28)] min-h-[420px] sm:min-h-[490px] lg:min-h-[540px] flex items-end">
          {/* Parallax Banner Photography */}
          <div ref={imgWrapRef} className="absolute inset-0 will-change-transform">
            <Image
              src={image}
              alt={alt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          {/* Rich Color Gradient Scrim for Legibility */}
          <div
            className={`absolute inset-0 bg-gradient-to-tr ${styles.overlay}`}
            aria-hidden="true"
          />

          {/* Top Floating Architectural Tags */}
          {tags.length > 0 && (
            <div className="absolute top-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 z-10">
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-950/55 backdrop-blur-md border border-white/25 text-xs font-medium text-white shadow-xs"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${styles.tagDot}`} />
                    {tag}
                  </span>
                ))}
              </div>
              <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-semibold uppercase tracking-widest text-white">
                Aravalli Greens
              </span>
            </div>
          )}

          {/* Bottom Content Panel */}
          <div className="relative z-10 w-full p-7 sm:p-10 lg:p-14">
            <div className="max-w-2xl space-y-4">
              {eyebrow && (
                <span
                  className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border backdrop-blur-md text-xs font-semibold uppercase tracking-widest ${styles.badge}`}
                >
                  {eyebrow}
                </span>
              )}
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-tight text-balance">
                {title}
              </h2>
              <p className="text-base sm:text-lg text-stone-100/90 leading-relaxed max-w-xl">
                {description}
              </p>

              {ctaLabel && ctaHref && (
                <div className="pt-2">
                  <MagneticWrap>
                    <Link href={ctaHref} className="group inline-block">
                      <Button
                        size="lg"
                        className={`${styles.cta} border-0 shadow-lg animate-shimmer-sweep transition-all duration-300`}
                      >
                        <span>{ctaLabel}</span>
                        <svg
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </Button>
                    </Link>
                  </MagneticWrap>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
