"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";

const TESTIMONIALS = [
  {
    quote:
      "“The initial topographic sketch to the final courtyard stone detailing. Everything was delivered on schedule and feels effortless to live in.”",
    author: "Vikramaditya Kapoor",
    role: "Homeowner · Vasant Vihar",
    avatar: "/team/rajesh-mehta.svg"
  },
  {
    quote:
      "“Their restraint with walnut millwork, brushed brass, and panoramic Aravalli views transformed our penthouse into a calm, sunlit gallery space.”",
    author: "Ananya Malhotra",
    role: "Homeowner · Golf Course Road",
    avatar: "/team/priya-sharma.svg"
  },
  {
    quote:
      "“Restoring a 1950s Lodhi Estate bungalow required deep respect for Burma teak alongside modern comfort. Every detail exceeded expectations.”",
    author: "Dr. Siddharth Rao",
    role: "Homeowner · Lodhi Estate",
    avatar: "/team/vikram-singh.svg"
  }
];

export function HomeTestimonialsBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  return (
    <section
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden bg-[#181615]"
      aria-labelledby="testimonials-heading"
    >
      <Image
        src="/images/projects/gcr-penthouse.jpg"
        alt="Luxury residential interior backdrop"
        fill
        unoptimized
        className="object-cover object-center opacity-55"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#141414]/85 via-[#141414]/55 to-[#141414]/45"
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75">
              <span className="w-6 h-px bg-white/40" />
              Testimonials
            </span>
            <h2
              id="testimonials-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[4rem] font-bold tracking-[-0.02em] leading-[1.12] text-white max-w-md"
            >
              What clients say about our design work
            </h2>
            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white hover:text-stone-900 text-white flex items-center justify-center transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white hover:text-stone-900 text-white flex items-center justify-center transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="bg-white text-stone-900 rounded-[2px] p-8 sm:p-10 shadow-2xl max-w-lg w-full h-[500px] sm:h-[520px] lg:h-[330px]">
              <div className="flex items-center gap-1 text-stone-800 mb-5" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="font-sans text-base sm:text-lg font-medium text-stone-800 leading-relaxed mb-8">
                {current.quote}
              </blockquote>

              <div className="flex items-center justify-between pt-5 border-t border-stone-200">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden bg-stone-100 border border-stone-200">
                    <Image
                      src={current.avatar}
                      alt={current.author}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-sans text-sm font-bold text-stone-900">{current.author}</p>
                    <p className="text-xs text-stone-500">{current.role}</p>
                  </div>
                </div>
                <span className="text-3xl font-bold text-stone-200 select-none" aria-hidden="true">
                  &rdquo;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeContactBanner() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;
    setSubmitted(true);
  };

  return (
    <section
      className="relative py-20 sm:py-28 overflow-hidden bg-[#261F1A]"
      aria-labelledby="home-contact-heading"
    >
      <Image
        src="/images/banners/studio-courtyard-banner.jpg"
        alt="Warm architectural studio backdrop"
        fill
        unoptimized
        className="object-cover object-center opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#231C17]/92 via-[#231C17]/78 to-[#231C17]/75"
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Studio Details */}
          <div className="lg:col-span-5 text-white space-y-8">
            <div>
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/65 mb-4">
                <span className="w-6 h-px bg-white/35" />
                Get In Touch
              </span>
              <h2
                id="home-contact-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] leading-[1.1] text-white"
              >
                Ready To Start Your Home Project?
              </h2>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/15 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/55 mb-1.5">
                  Address
                </p>
                <p className="text-white/90 leading-relaxed max-w-xs">{siteConfig.address.full}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/55 mb-1.5">
                  Support
                </p>
                <p className="text-white/90">{siteConfig.phone}</p>
                <p className="text-white/75">{siteConfig.email}</p>
              </div>
            </div>
          </div>

          {/* Right Clean Architectural Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[2px] p-8 sm:p-10 text-white space-y-4">
                <h3 className="text-2xl font-bold">Inquiry Received</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Thank you, {formState.name}. Our Hauz Khas studio team will review your project
                  brief and respond within 2 business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: "", phone: "", email: "", service: "", message: "" });
                  }}
                  className="inline-flex items-center gap-2 bg-white text-stone-950 font-semibold text-xs px-5 py-3 rounded-[2px] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="hc-name" className="block text-xs font-semibold text-white/90 mb-2">
                      Full Name *
                    </label>
                    <input
                      id="hc-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-white/10 border border-white/25 rounded-[2px] px-4 py-3 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="hc-phone" className="block text-xs font-semibold text-white/90 mb-2">
                      Phone *
                    </label>
                    <input
                      id="hc-phone"
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 98..."
                      className="w-full bg-white/10 border border-white/25 rounded-[2px] px-4 py-3 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="hc-email" className="block text-xs font-semibold text-white/90 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="hc-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full bg-white/10 border border-white/25 rounded-[2px] px-4 py-3 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="hc-service" className="block text-xs font-semibold text-white/90 mb-2">
                      Services *
                    </label>
                    <select
                      id="hc-service"
                      required
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full bg-[#2b231e] border border-white/25 rounded-[2px] px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors"
                    >
                      <option value="">Select a discipline</option>
                      {siteConfig.practiceAreas.map((area) => (
                        <option key={area.id} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="hc-msg" className="block text-xs font-semibold text-white/90 mb-2">
                    Write Message *
                  </label>
                  <textarea
                    id="hc-msg"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell us about your site, timeline, and spatial goals..."
                    className="w-full bg-white/10 border border-white/25 rounded-[2px] px-4 py-3 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-center sm:justify-start">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-semibold text-sm px-7 py-3.5 rounded-[2px] shadow-md transition-all duration-300 cursor-pointer"
                  >
                    <span>Send Message</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9.5" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 12h7m0 0l-2.75-2.75M15.5 12l-2.75 2.75" />
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
