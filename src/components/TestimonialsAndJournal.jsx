"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { GsapStagger, TiltCard } from "@/components/HomeMotion";

const TESTIMONIALS = [
  {
    quote:
      "Aravalli Greens transformed our sloped Vasant Vihar plot into a sunlit sanctuary. Even in May afternoons, the central water courtyard cools the entire living pavilion naturally.",
    author: "Vikramaditya & Meera Kapoor",
    project: "Aravalli Greens Residence · Vasant Vihar",
    year: "2025"
  },
  {
    quote:
      "Their restraint with walnut millwork, brushed brass, and panoramic Aravalli framing gave our Golf Course Road penthouse an effortless gallery calm without feeling cold.",
    author: "Ananya Malhotra",
    project: "Golf Course Road Penthouse · Gurugram",
    year: "2024"
  },
  {
    quote:
      "Restoring a 1950s Lodhi Estate bungalow required deep respect for original Burma teak while introducing modern comfort. Every detail feels timeless and lived-in.",
    author: "Dr. Siddharth & Kavita Rao",
    project: "Lodhi Estate Restoration · New Delhi",
    year: "2023"
  }
];

const JOURNAL_ENTRIES = [
  {
    tag: "Bioclimatic Design",
    date: "Autumn 2025",
    title: "Designing Cool Microclimates with Water Courts & Sandstone Louvers",
    excerpt:
      "How passive cross-ventilation and thermal mass reduce summer heat gain across South Delhi residences.",
    image: "/images/projects/hauz-khas-courtyard.jpg",
    href: "/about"
  },
  {
    tag: "Interior Architecture",
    date: "Summer 2025",
    title: "Pairing Seasoned Teak, Calacatta Marble & Color in Modern Homes",
    excerpt:
      "A study on balancing warm natural stone surfaces with vibrant emerald, saffron, and indigo upholstery.",
    image: "/images/projects/gcr-penthouse.jpg",
    href: "/projects/golf-course-road-penthouse"
  },
  {
    tag: "Urban Ecology",
    date: "Spring 2025",
    title: "Vertical Sky Gardens & Transit-Oriented Living in Delhi NCR",
    excerpt:
      "Integrating lush multi-level botanical terraces into high-density mixed-use developments in Saket and Noida.",
    image: "/images/projects/saket-mixed-use.jpg",
    href: "/projects/saket-mixed-use-development"
  }
];

export default function TestimonialsAndJournal() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const current = TESTIMONIALS[activeTestimonial];

  const handlePrev = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <>
      {/* Aurevo Client Testimonials Band */}
      <section
        className="section-padding bg-[#181615] text-stone-100 relative overflow-hidden"
        aria-labelledby="testimonials-heading"
      >
        <div
          className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-terracotta-600/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 left-0 w-96 h-96 rounded-full bg-emerald-600/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="container-main relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <ScrollReveal className="lg:col-span-4 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#d4b07e]">
                <span className="w-6 h-px bg-[#d4b07e]" />
                Client Perspectives
              </span>
              <h2 id="testimonials-heading" className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-tight">
                Spaces Measured by How They Feel to Live In
              </h2>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous client testimonial"
                  className="w-11 h-11 rounded-full border border-stone-700 hover:border-[#d4b07e] hover:bg-white/5 text-stone-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next client testimonial"
                  className="w-11 h-11 rounded-full border border-stone-700 hover:border-[#d4b07e] hover:bg-white/5 text-stone-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <span className="ml-2 text-xs font-medium tracking-widest text-stone-400">
                  0{activeTestimonial + 1} / 0{TESTIMONIALS.length}
                </span>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-8">
              <div className="rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-8 sm:p-10 lg:p-12 relative">
                <span
                  className="font-serif text-6xl text-[#d4b07e]/40 leading-none select-none block mb-3"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <blockquote className="font-serif text-2xl sm:text-3xl text-stone-100 leading-relaxed italic mb-8">
                  {current.quote}
                </blockquote>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                  <div>
                    <p className="font-serif text-xl text-white font-medium">{current.author}</p>
                    <p className="text-xs uppercase tracking-widest text-[#d4b07e] mt-1">
                      {current.project}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {TESTIMONIALS.map((t, idx) => (
                      <button
                        key={t.author}
                        type="button"
                        onClick={() => setActiveTestimonial(idx)}
                        aria-label={`Select testimonial from ${t.author}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === activeTestimonial
                            ? "w-8 bg-[#d4b07e]"
                            : "w-2 bg-stone-600 hover:bg-stone-400"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Aurevo Editorial Journal / Press Section */}
      <section className="section-padding bg-white" aria-labelledby="journal-heading">
        <div className="container-main">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9c7a4d]">
                <span className="w-6 h-px bg-[#9c7a4d]" />
                Studio Journal
              </span>
              <h2 id="journal-heading" className="heading-2 mt-3">
                Essays on Craft, Climate &amp; Space
              </h2>
            </div>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-stone-900 hover:text-terracotta-600 transition-colors self-start md:self-auto"
            >
              <span>Read Studio Philosophy</span>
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
          </ScrollReveal>

          <GsapStagger className="grid md:grid-cols-3 gap-7 lg:gap-8">
            {JOURNAL_ENTRIES.map((post) => (
              <div key={post.title} data-gsap-item>
                <TiltCard intensity={3} className="h-full rounded-2xl">
                  <Link
                    href={post.href}
                    className="group flex flex-col h-full bg-[#FAF8F5] rounded-2xl border border-stone-200/85 overflow-hidden hover:bg-white hover:shadow-lg transition-all duration-300"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-sand-100">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        unoptimized
                        className="object-cover img-hover-smooth"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold uppercase tracking-wider text-stone-800">
                        {post.tag}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <span className="text-[11px] font-medium uppercase tracking-widest text-[#9c7a4d] mb-2">
                        {post.date}
                      </span>
                      <h3 className="font-serif text-2xl font-medium text-stone-900 group-hover:text-terracotta-600 transition-colors mb-2.5 leading-snug">
                        {post.title}
                      </h3>
                      <p className="body-sm text-stone-600 flex-1">{post.excerpt}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-stone-900 group-hover:text-terracotta-600 transition-colors">
                        Read Essay
                        <svg
                          className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </div>
            ))}
          </GsapStagger>
        </div>
      </section>
    </>
  );
}
