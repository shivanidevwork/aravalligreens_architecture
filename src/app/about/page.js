import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import { GsapStagger } from "@/components/HomeMotion";
import { siteConfig } from "@/data/site";
import { generateOrganizationSchema, generateBreadcrumbSchema } from "@/components/StructuredData";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Aravalli Greens Residence — our company story, architectural mission and vision, studio leadership team, and Hauz Khas Enclave practice in New Delhi.",
  alternates: {
    canonical: "/about"
  },
  openGraph: {
    title: "About Us | Aravalli Greens Residence",
    description:
      "Our company story, architectural mission and vision, and studio leadership team in New Delhi.",
    url: "https://aravalligreens.in/about",
    images: ["/og-about.svg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Aravalli Greens Residence",
    description:
      "Our company story, architectural mission and vision, and studio leadership team in New Delhi.",
    images: ["/og-about.svg"]
  }
};

const structuredData = [
  generateOrganizationSchema(siteConfig),
  generateBreadcrumbSchema([
    { label: "Home", href: "https://aravalligreens.in/" },
    { label: "About", href: "https://aravalligreens.in/about" }
  ])
];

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

export default function About() {
  return (
    <div className="bg-white text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* 1. Banner — Split Architectural Studio Showcase Hero */}
      <section
        className="relative min-h-[78vh] lg:min-h-[86vh] flex items-center overflow-hidden pt-28 pb-16 lg:pb-20 bg-[#141414]"
        aria-labelledby="about-hero-heading"
      >
        {/* Subtle Atmospheric Backdrop */}
        <Image
          src="/images/banners/cta-twilight-banner.jpg"
          alt=""
          fill
          priority
          unoptimized
          aria-hidden="true"
          className="object-cover object-center opacity-22 pointer-events-none select-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#141414]/92 via-[#181615]/82 to-[#2C241E]/80 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 container-main">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Typography & Quick Studio Index */}
            <ScrollReveal immediate className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-300">
                <span className="w-8 h-px bg-stone-500" />
                About Our Practice · New Delhi
              </span>

              <h1
                id="about-hero-heading"
                className="font-sans text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-bold uppercase tracking-[-0.025em] leading-[1.02] text-white"
              >
                CRAFTING
                <br />
                LIVING
                <br />
                ARCHITECTURE
              </h1>

              <p className="font-sans text-sm sm:text-base text-stone-300 leading-relaxed max-w-lg">
                Founded in 2010 at Plot 18, Hauz Khas Enclave, New Delhi—Aravalli Greens Residence
                is a multidisciplinary architecture, interior design, and real estate practice
                rooted in the climate and geology of Delhi NCR.
              </p>

              {/* Inline Studio Stat Strip */}
              <div className="grid grid-cols-3 gap-4 py-5 border-y border-white/15 max-w-md">
                <div>
                  <span className="block font-sans text-2xl font-bold text-white">2010</span>
                  <span className="text-[11px] uppercase tracking-wider text-stone-400">
                    Founded
                  </span>
                </div>
                <div className="border-l border-white/15 pl-4">
                  <span className="block font-sans text-2xl font-bold text-white">
                    {siteConfig.metrics.projectsCompleted}+
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-stone-400">
                    Works Built
                  </span>
                </div>
                <div className="border-l border-white/15 pl-4">
                  <span className="block font-sans text-2xl font-bold text-white">
                    {siteConfig.metrics.teamMembers}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-stone-400">
                    Specialists
                  </span>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap gap-4">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-sans font-semibold text-sm px-6 py-4 rounded-[2px] shadow-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <span>Explore Our Works</span>
                  <CircleArrowIcon className="w-4 h-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Right Framed Architectural Showcase Plate */}
            <ScrollReveal delay={120} className="lg:col-span-6">
              <div className="relative">
                <div className="group relative aspect-[4/3.2] rounded-[2px] overflow-hidden border border-white/15 shadow-2xl">
                  <Image
                    src="/images/banners/studio-courtyard-banner.jpg"
                    alt="Aravalli Greens courtyard pavilion in Hauz Khas New Delhi"
                    fill
                    priority
                    unoptimized
                    className="object-cover object-center img-hover-smooth"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#141414]/60 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Floating Studio Location Stamp Card */}
                <div className="sm:absolute sm:-bottom-6 sm:left-6 bg-white text-stone-900 rounded-[2px] p-5 sm:p-6 shadow-xl border border-stone-200 max-w-xs mt-4 sm:mt-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400 mb-1">
                    Studio Headquarters
                  </span>
                  <p className="font-sans text-sm font-bold text-stone-900">
                    Plot 18, Hauz Khas Enclave
                  </p>
                  <p className="text-xs text-stone-500 mt-0.5">New Delhi, Delhi 110016 · India</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. About Company — Asymmetric Editorial Narrative & Photo Mosaic */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white" aria-labelledby="about-company-heading">
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Editorial Narrative & Architectural Quote */}
            <ScrollReveal className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                <span className="w-8 h-px bg-stone-300" />
                About Company
              </span>

              <h2
                id="about-company-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] leading-[1.12] text-stone-900"
              >
                Architecture Shaped by Climate, Materiality &amp; Craft
              </h2>

              <p className="text-base text-stone-600 leading-relaxed">
                At Aravalli Greens Residence, we approach every commission—whether a private
                residence in Vasant Vihar, a heritage restoration in Lodhi Estate, or a multi-acre
                NCR development—as an enduring dialogue between structure and landscape.
              </p>

              <p className="text-sm sm:text-base text-stone-500 leading-relaxed">
                Our multidisciplinary studio integrates passive cooling, courtyard daylighting, local
                Dholpur sandstone, and bespoke timber joinery under one roof—guiding clients from
                initial feasibility through turnkey handover.
              </p>

              <div className="pt-2">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-3 bg-[#2C241E] hover:bg-stone-900 text-white text-xs font-semibold px-6 py-3.5 rounded-[2px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span>View Selected Projects</span>
                  <CircleArrowIcon className="w-4 h-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Right Asymmetric Architectural Photo Mosaic */}
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal>
                <div className="group relative aspect-[16/10] rounded-[2px] overflow-hidden bg-stone-100 border border-stone-200/70">
                  <Image
                    src="/images/projects/lodhi-estate.jpg"
                    alt="Lodhi Estate restored heritage interior with Burma teak joinery"
                    fill
                    unoptimized
                    className="object-cover img-hover-smooth"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section
        className="py-20 sm:py-24 lg:py-28 bg-[#F7F6F4] border-y border-stone-200/70"
        aria-labelledby="mission-vision-heading"
      >
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-14">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                <span className="w-8 h-px bg-stone-300" />
                Purpose &amp; Direction
              </span>
            </div>
            <ScrollReveal className="lg:col-span-8">
              <h2
                id="mission-vision-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] leading-[1.12] text-stone-900"
              >
                Our Mission &amp; Vision
              </h2>
            </ScrollReveal>
          </div>

          <GsapStagger className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <div
              data-gsap-item
              className="bg-white rounded-[2px] p-8 sm:p-10 shadow-[0_14px_45px_-18px_rgba(24,22,21,0.08)] flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_55px_-18px_rgba(24,22,21,0.16)]"
            >
              <div className="flex items-start justify-between gap-4 mb-8">
                <svg
                  className="w-10 h-10 text-stone-800"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.25}
                  viewBox="0 0 36 36"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="18" r="12" />
                  <circle cx="18" cy="18" r="5" />
                  <path strokeLinecap="round" d="M18 3v6M18 27v6M3 18h6M27 18h6" />
                </svg>
                <span className="font-sans text-3xl font-bold text-stone-200 select-none">01</span>
              </div>
              <div>
                <h3 className="font-sans text-2xl font-semibold text-stone-900 mb-3 tracking-[-0.015em]">
                  Our Mission
                </h3>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  To craft context-responsive residences, tactile interiors, and thoughtful real
                  estate developments across Delhi NCR—combining passive bioclimatic intelligence,
                  honest regional materials like Dholpur sandstone and seasoned teak, and transparent
                  project execution from initial concept to site handover.
                </p>
              </div>
            </div>

            <div
              data-gsap-item
              className="bg-white rounded-[2px] p-8 sm:p-10 shadow-[0_14px_45px_-18px_rgba(24,22,21,0.08)] flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_55px_-18px_rgba(24,22,21,0.16)]"
            >
              <div className="flex items-start justify-between gap-4 mb-8">
                <svg
                  className="w-10 h-10 text-stone-800"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.25}
                  viewBox="0 0 36 36"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 18s5.5-9 14-9 14 9 14 9-5.5 9-14 9-14-9-14-9z"
                  />
                  <circle cx="18" cy="18" r="4" />
                </svg>
                <span className="font-sans text-3xl font-bold text-stone-200 select-none">02</span>
              </div>
              <div>
                <h3 className="font-sans text-2xl font-semibold text-stone-900 mb-3 tracking-[-0.015em]">
                  Our Vision
                </h3>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  To set the benchmark for enduring Indian residential architecture rooted in the
                  Aravalli landscape—where sunlit courtyards, natural ventilation, and refined
                  craftsmanship create calm, sustainable sanctuaries that age gracefully across
                  generations.
                </p>
              </div>
            </div>
          </GsapStagger>
        </div>
      </section>

      {/* 4. Teams Photos */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white" aria-labelledby="team-heading">
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-14">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                <span className="w-8 h-px bg-stone-300" />
                Our Team
              </span>
            </div>
            <ScrollReveal className="lg:col-span-8">
              <h2
                id="team-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.02em] leading-[1.12] text-stone-900 max-w-2xl"
              >
                Meet The Professionals Behind Every Project
              </h2>
            </ScrollReveal>
          </div>

          <GsapStagger className="grid md:grid-cols-3 gap-7">
            {siteConfig.team.map((member) => (
              <div key={member.name} data-gsap-item className="group">
                {/* <div className="mb-3">
                  <h3 className="font-sans text-base font-semibold text-stone-900">{member.name}</h3>
                  <p className="text-xs text-stone-500 mt-0.5">{member.role}</p>
                </div> */}
                <div className="relative aspect-[4/4.2] rounded-[2px] overflow-hidden bg-[#EFECE8] border border-stone-200/80 mb-4">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    unoptimized
                    className="object-cover img-hover-smooth"
                  />
                </div>
             
              </div>
            ))}
          </GsapStagger>
        </div>
      </section>

      {/* 5. CTA */}
      <section
        className="relative py-24 sm:py-32 overflow-hidden bg-[#261F1A]"
        aria-labelledby="contact-cta-heading"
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
              id="contact-cta-heading"
              className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.1] text-white mb-4"
            >
              Have a Project in Mind?
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
              Visit our studio at Plot 18, Hauz Khas Enclave, or schedule a virtual consultation to
              discuss your architectural aspirations.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-semibold text-xs sm:text-sm px-7 py-4 rounded-[2px] shadow-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-xl"
            >
              <span>Get in Touch</span>
              <CircleArrowIcon className="w-4 h-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
