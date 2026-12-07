import Link from "next/link";
import Image from "next/image";
import HomeHero from "@/components/HomeHero";
import CreativeProjectsSlider from "@/components/CreativeProjectsSlider";
import { HomeTestimonialsBanner } from "@/components/HomeInteractiveSections";
import ScrollReveal from "@/components/ScrollReveal";
import Accordion, { AccordionItem } from "@/components/Accordion";
import {
  ScrollProgressBar,
  AnimatedCounter,
  GsapStagger
} from "@/components/HomeMotion";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
  generateFAQSchema,
  generateBreadcrumbSchema
} from "@/components/StructuredData";

export const metadata = {
  title: "Aravalli Greens Residence | Architecture, Interior Design & Real Estate, New Delhi",
  description:
    "Premier architectural practice in New Delhi specializing in residential architecture, interior design, and real estate developments. Featured project: Aravalli Greens Residence, Vasant Vihar.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Aravalli Greens Residence | Architecture, Interior Design & Real Estate, New Delhi",
    description:
      "Premier architectural practice in New Delhi specializing in residential architecture, interior design, and real estate developments.",
    url: "https://aravalligreens.in/",
    images: ["/og-home.svg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Aravalli Greens Residence | New Delhi",
    description:
      "Premier architectural practice in New Delhi specializing in residential architecture, interior design, and real estate developments.",
    images: ["/og-home.svg"]
  }
};

const structuredData = [
  generateOrganizationSchema(siteConfig),
  generateWebSiteSchema(siteConfig),
  generateFAQSchema(siteConfig.faqs),
  generateBreadcrumbSchema([{ label: "Home", href: "https://aravalligreens.in/" }])
];

const aboutFeatures = [
  {
    title: "Design & Architecture",
    description:
      "We bring your vision to life through creative design and bespoke architectural solutions.",
    icon: (
      <svg className="w-20 h-20 text-stone-700" fill="none" stroke="currentColor" strokeWidth="1.25" viewBox="0 0 40 40" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 32V11l14-6v27H6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 21l3-3 3 3v7h-6v-7z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M24 7v25m-2-25h4m-4 25h4M24 13h2m-2 6h2m-2 6h2" />
      </svg>
    )
  },
  {
    title: "Interiors & Upgrades",
    description:
      "Give your property a fresh new look with our tailored interior design and upgrade services.",
    icon: (
      <svg className="w-20 h-20 text-stone-700" fill="none" stroke="currentColor" strokeWidth="1.25" viewBox="0 0 40 40" aria-hidden="true">
        <rect x="7" y="7" width="18" height="26" rx="1" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 12h10v8H11zM11 24h5v9M16 12v8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M30 9v21l-1.5 3-1.5-3V9h3z" />
      </svg>
    )
  },
  {
    title: "Satisfaction Guaranteed",
    description:
      "We are committed to delivering exceptional results through transparent communication.",
    icon: (
      <svg className="w-20 h-20 text-stone-700" fill="none" stroke="currentColor" strokeWidth="1.25" viewBox="0 0 40 40" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h20v20a3 3 0 01-3 3H9V8z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M29 25h3a3 3 0 010 6h-6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 17l5-4 5 4v6H14v-6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 26h12m-12 0l2-2m-2 2l2 2m10-2l-2-2m2 2l-2 2" />
      </svg>
    )
  }
];

const trustedStats = [
  {
    label: "Years of Combined Experience",
    value: siteConfig.metrics.yearsExperience,
    suffix: "+",
    offset: "lg:translate-y-0"
  },
  {
    label: "Small Fixes & Full Home Commissions Done Right",
    value: siteConfig.metrics.projectsCompleted,
    suffix: "+",
    offset: "lg:translate-y-20"
  },
  {
    label: "Client Retention Rate Across Our Entire Portfolio",
    value: 96,
    suffix: "%",
    offset: "lg:translate-y-6"
  },
  {
    label: "Architects, Designers & Site Specialists",
    value: siteConfig.metrics.teamMembers,
    suffix: "+",
    offset: "lg:translate-y-2"
  }
];

const serviceShowcases = [
  {
    index: "01",
    id: "residential-architecture",
    title: "Residential Architecture",
    image: "/images/projects/aravalli-greens-residence.jpg",
    description:
      "Transform your plot into the home you've always envisioned—from stepped courtyard villas to sunlit modern pavilions."
  },
  {
    index: "02",
    id: "interior-design",
    title: "Interior Design & Fit-Out",
    image: "/images/projects/gcr-penthouse.jpg",
    description:
      "Custom walnut millwork, stone surfaces, and curated lighting schemes that make everyday living feel calm and intentional."
  },
  {
    index: "03",
    id: "real-estate-developments",
    title: "Real Estate Developments",
    image: "/images/projects/saket-mixed-use.jpg",
    description:
      "Thoughtfully masterplanned residential towers, clubhouses, and plotted communities engineered for Delhi NCR's climate."
  }
];

const strategySteps = [
  {
    step: "01",
    title: "Plan & Design Your Vision",
    description:
      "Share your site, budget, and lifestyle goals so we can translate them into a clear architectural concept.",
    icon: (
      <svg className="w-9 h-9 text-stone-800" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 36 36" aria-hidden="true">
        <rect x="6" y="6" width="18" height="24" rx="1" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 12h10M10 17h7M10 22h5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M28 8l3 3-9 9-4 1 1-4 9-9z" />
      </svg>
    )
  },
  {
    step: "02",
    title: "Space Optimization",
    description:
      "Balanced layouts, daylight courts, and thermal louvers so every square foot works harder.",
    icon: (
      <svg className="w-9 h-9 text-stone-800" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 36 36" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 5l12 6.5v13L18 31 6 24.5v-13L18 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18l12-6.5M18 18v13M18 18L6 11.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14.8l12-6.3" strokeDasharray="2 2" />
      </svg>
    )
  },
  {
    step: "03",
    title: "Planning & Coordination",
    description:
      "We establish clear structural milestones and schedules to keep every phase of your build on track.",
    icon: (
      <svg className="w-9 h-9 text-stone-800" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 36 36" aria-hidden="true">
        <rect x="5" y="8" width="26" height="22" rx="1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 14h26M12 5v5M24 5v5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 20h6M11 25h10M21 20l2 2 4-4" />
      </svg>
    )
  },
  {
    step: "04",
    title: "Project Handover",
    description:
      "We refine the final stone, timber, and landscape details and walk you through your finished home.",
    icon: (
      <svg className="w-9 h-9 text-stone-800" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 36 36" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 17l12-10 12 10v13H6V17z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 30v-8h8v8" />
        <circle cx="18" cy="14" r="2" />
      </svg>
    )
  }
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

export default function Home() {
  return (
    <div className="bg-white text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <ScrollProgressBar />

      {/* 1. Reference Hero Section */}
      <HomeHero />

      {/* 2. About Company — Asymmetrical Editorial Introduction with Full-Section Background Image */}
      <section className="pt-20 sm:pt-24 lg:pt-28 bg-[#FAF9F7] relative overflow-hidden" aria-labelledby="about-company-heading">
        {/* Full-Section Architectural Background Image */}
        <Image
          src="/images/projects/greater-kailash-villa.jpg"
          alt=""
          fill
          unoptimized
          aria-hidden="true"
          className="object-cover object-center opacity-25 pointer-events-none select-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/82 via-[#FAF9F7]/82 to-[#F4F3F0]/96 pointer-events-none"
          aria-hidden="true"
        />

        <div className="container-main relative z-10">
          {/* Top Eyebrow + Headline Row */}
          <div className="grid lg:grid-cols-12 gap-8 items-start mb-12 lg:mb-16">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                <span className="w-8 h-px bg-stone-300" />
                About Company
              </span>
            </div>
            <ScrollReveal className="lg:col-span-8">
              <h2
                id="about-company-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-[-0.02em] leading-[1.12] text-stone-900 max-w-4xl"
              >
                Designing Aravalli Homes With Experience You Can Trust
              </h2>
            </ScrollReveal>
          </div>

          {/* Asymmetrical 3-Column Visual + Editorial Copy */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start pb-16 lg:pb-20">
            <ScrollReveal className="lg:col-span-3">
              <div className="group relative aspect-[4/4.8] rounded-[2px] overflow-hidden bg-stone-100">
                <Image
                  src="/images/projects/hauz-khas-courtyard.jpg"
                  alt="Hauz Khas sunlit courtyard architecture"
                  fill
                  unoptimized
                  className="object-cover img-hover-smooth"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={90} className="lg:col-span-5">
              <div className="group relative aspect-[4/3.2] rounded-[2px] overflow-hidden bg-stone-100">
                <Image
                  src="/images/projects/aravalli-greens-residence.jpg"
                  alt="Aravalli Greens Residence sandstone and courtyard facade"
                  fill
                  unoptimized
                  className="object-cover img-hover-smooth"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={160} className="lg:col-span-4 space-y-5 lg:pl-2">
              <p className="text-lg font-semibold text-stone-900 leading-relaxed">
                We are an architecture, interior design, and real estate practice committed to
                elevating living spaces through thoughtful craftsmanship, reliable service, and
                superior build quality.
              </p>
              <p className="text-md text-stone-700 leading-relaxed">
                At Aravalli Greens, we believe every home holds a unique story. Our mission is to
                shape sunlit sanctuaries that balance Dholpur sandstone, natural daylight, and
                quiet functionality across Delhi NCR.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 bg-[#2C241E] hover:bg-stone-900 text-white text-xs font-semibold px-6 py-3.5 rounded-[2px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span>Learn About Us</span>
                  <CircleArrowIcon className="w-4 h-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom 3-Column Feature Strip sharing the Full-Section Background */}
        <div className="relative border-t border-stone-200/60 py-16 sm:py-20 overflow-hidden z-10">
          {/* 4-Column Architectural Hairline Grid */}
          <div
            className="absolute inset-0 container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 pointer-events-none"
            aria-hidden="true"
          >
            <div className="border-r border-stone-300/60 h-full" />
            <div className="border-r border-stone-300/60 h-full" />
            <div className="hidden lg:block border-r border-stone-300/60 h-full" />
            <div className="hidden lg:block h-full" />
          </div>

          {/* Faint Architectural Wireframe Perspective Sketch Watermark */}
          <svg
            className="absolute -left-10 -top-6 w-[520px] h-[340px] text-stone-400/20 pointer-events-none"
            viewBox="0 0 520 340"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
          >
            <polygon points="40,220 220,120 440,170 260,290" />
            <polygon points="40,130 220,30 440,80 260,200" />
            <line x1="40" y1="130" x2="40" y2="220" />
            <line x1="220" y1="30" x2="220" y2="120" />
            <line x1="440" y1="80" x2="440" y2="170" />
            <line x1="260" y1="200" x2="260" y2="290" />
            <rect x="90" y="135" width="95" height="65" transform="skewY(-24)" />
            <rect x="295" y="130" width="90" height="75" transform="skewY(14)" />
            <line x1="0" y1="275" x2="500" y2="275" strokeDasharray="4 4" />
          </svg>

          <div className="container-main relative z-10">
            <GsapStagger className="grid md:grid-cols-3 gap-6 lg:gap-7">
              {aboutFeatures.map((feat) => (
                <div
                  key={feat.title}
                  data-gsap-item
                  className="flex items-center gap-6 px-7 py-8 sm:px-8 sm:py-9 bg-white rounded-[2px] shadow-[0_14px_45px_-18px_rgba(24,22,21,0.1)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_55px_-18px_rgba(24,22,21,0.16)]"
                >
                  <div className="flex-shrink-0">{feat.icon}</div>
                  <div>
                    <h3 className="font-sans text-[20px] font-semibold text-stone-900 mb-2 tracking-[-0.01em]">
                      {feat.title}
                    </h3>
                    <p className="text-[16px] text-stone-500 leading-relaxed">{feat.description}</p>
                  </div>
                </div>
              ))}
            </GsapStagger>
          </div>
        </div>
      </section>

      {/* 3. Full-Bleed Architectural Photo Banner with Edge-to-Edge TRUSTED EXPERIENCE & Staggered White Stat Cards */}
      <section
        className="relative pt-3 sm:pt-5 pb-20 sm:pb-24 lg:pb-28 overflow-hidden bg-[#1C1917]"
        aria-label="Trusted studio experience metrics"
      >
        <Image
          src="/images/banners/studio-courtyard-banner.jpg"
          alt="Sunlit courtyard pavilion architectural background"
          fill
          unoptimized
          className="object-cover object-center opacity-80"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#141414]/45 via-[#141414]/25 to-[#141414]/65"
          aria-hidden="true"
        />

        {/* Full-Width Edge-to-Edge Display Heading matching Reference Screenshot */}
        <div className="relative z-10 w-full px-2 sm:px-4 mb-10 sm:mb-32">
          <ScrollReveal>
            <h2 className="font-sans text-[clamp(2.15rem,9.1vw,9.4rem)] font-bold uppercase tracking-[-0.02em] leading-[0.88] text-white text-center whitespace-nowrap select-none">
              TRUSTED EXPERIENCE
            </h2>
          </ScrollReveal>
        </div>

        <div className="relative z-10 container-main">
          <GsapStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 pb-8 lg:pb-20">
            {trustedStats.map((stat) => (
              <div key={stat.label} data-gsap-item className={stat.offset}>
                <div className="bg-white rounded-[2px] p-7 sm:p-8 shadow-xl min-h-[210px] flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-2xl">
                  <p className="text-lg font-medium text-stone-500 leading-relaxed max-w-[190px]">
                    {stat.label}
                  </p>
                  <div className="font-sans text-4xl sm:text-5xl font-bold tracking-tight text-stone-950 pt-6">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                </div>
              </div>
            ))}
          </GsapStagger>
        </div>
      </section>

      {/* 4. Sticky Left Title + Stacked Large Photo Services */}
      <section
        className="py-20 sm:py-24 lg:py-28 bg-[#F7F6F4] border-y border-stone-200/70"
        aria-labelledby="services-heading"
      >
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Sticky Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col justify-between lg:min-h-[68vh]">
              <ScrollReveal className="space-y-5">
                <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                  <span className="w-8 h-px bg-stone-300" />
                  Our Services
                </span>
                <h2
                  id="services-heading"
                  className="font-sans text-3xl sm:text-6xl font-bold tracking-[-0.02em] leading-[1.12] text-stone-900"
                >
                  Explore Our Comprehensive Design Services
                </h2>
                <p className="text-sm text-stone-500 leading-relaxed">
                  From private residences and bespoke interiors to complete real estate
                  developments, every space is thoughtfully designed and delivered by one team.
                </p>
              </ScrollReveal>
 
            </div>

            {/* Right Stacked Widescreen Service Showcases */}
            <div className="lg:col-span-8 space-y-14">
              {serviceShowcases.map((service) => (
                <ScrollReveal key={service.id}>
                  <Link href={`/projects?category=${service.id}`} className="group block">
                    <div className="relative aspect-[16/9] rounded-[2px] overflow-hidden bg-stone-200 mb-5">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        unoptimized
                        className="object-cover img-hover-smooth"
                      />
                    </div>
                    <div className="grid sm:grid-cols-12 gap-4 items-start pt-1 border-b border-stone-200 pb-6">
                      <div className="sm:col-span-5">
                        <h3 className="font-sans text-2xl md:text-3xl font-semibold text-stone-900 group-hover:text-terracotta-600 transition-colors duration-400">
                          {service.title}
                        </h3>
                        <span className="block text-md font-semibold text-stone-400 mt-1">
                          {service.index}
                        </span>
                      </div>
                      <p className="sm:col-span-7 text-sm sm:text-base text-stone-500 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dark Architectural Banner + 2x2 Floating Strategy Cards */}
      <section
        className="relative py-20 sm:py-28 overflow-hidden bg-[#181615]"
        aria-labelledby="strategy-heading"
      >
        <Image
          src="/images/banners/cta-twilight-banner.jpg"
          alt="Architectural studio strategy backdrop"
          fill
          unoptimized
          className="object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141414]/78 via-[#141414]/55 to-[#141414]/40"
          aria-hidden="true"
        />

        <div className="relative z-10 container-main">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <ScrollReveal className="lg:col-span-5 text-white space-y-5">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
                <span className="w-8 h-px bg-white/35" />
                Work Process
              </span>
              <h2
                id="strategy-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-[-0.02em] leading-[1.1] text-white"
              >
                The Strategy Behind Every Project.
              </h2>
              <p className="text-sm md:text-lg text-stone-300 leading-relaxed max-w-md">
                Our process is clear—adapting, refining, and growing with your site. Armed with
                contextual craft and 3D precision, we transform concepts into living architecture.
              </p>
            </ScrollReveal>

            <GsapStagger className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {strategySteps.map((item) => (
                <div
                  key={item.step}
                  data-gsap-item
                  className="bg-white rounded-[2px] p-7 shadow-xl flex flex-col justify-between min-h-[205px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-11 h-11 flex items-center justify-start">
                      {item.icon}
                    </div>
                    <span className="font-sans text-3xl font-bold text-stone-200 select-none">
                      {item.step}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-sans text-base md:text-3xl font-semibold text-stone-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-stone-500 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </GsapStagger>
          </div>
        </div>
      </section>

      {/* 6. Creative Projects That Define Our Style */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white" aria-labelledby="projects-heading">
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-14">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                <span className="w-8 h-px bg-stone-300" />
                Featured Work
              </span>
            </div>
            <ScrollReveal className="lg:col-span-6">
              <h2
                id="projects-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-[-0.02em] leading-[1.12] text-stone-900"
              >
                Creative Projects That Define Our Style
              </h2>
            </ScrollReveal>
            <div className="lg:col-span-3 flex lg:justify-end">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 bg-[#2C241E] hover:bg-stone-900 text-white text-md font-semibold px-6 py-3.5 rounded-[2px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md"
              >
                <span>See Our Portfolio</span>
                <CircleArrowIcon className="w-4 h-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <CreativeProjectsSlider projects={projects} />
        </div>
      </section>

      {/* 7. Full-Bleed Dark Testimonial Banner */}
      <HomeTestimonialsBanner />

      {/* 8. Frequently Asked Questions Split */}
      <section
        className="py-20 sm:py-24 bg-[#F7F6F4] border-t border-stone-200/80"
        aria-labelledby="faq-heading"
      >
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <ScrollReveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                <span className="w-8 h-px bg-stone-300" />
                FAQ
              </span>
              <h2
                id="faq-heading"
                className="font-sans text-3xl sm:text-6xl font-bold tracking-[-0.02em] leading-[1.12] text-stone-900"
              >
                Frequently Asked Questions
              </h2>
              <p className="text-base text-stone-500 leading-relaxed max-w-sm">
                Have questions about costs, timelines, design approvals, and site execution? We
                share clear answers so you can plan your commission with confidence.
              </p>
            </ScrollReveal>

            <div className="lg:col-span-7">
              <Accordion>
                {siteConfig.faqs.map((faq, index) => (
                  <ScrollReveal key={faq.question} delay={index * 45}>
                    <AccordionItem
                      title={faq.question}
                      defaultOpen={index === 0}
                      className="border-stone-200/90 rounded-[2px] shadow-none"
                    >
                      <p className="body-base">{faq.answer}</p>
                    </AccordionItem>
                  </ScrollReveal>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Elevate Your Living Experience Full-Bleed CTA Banner */}
      <section
        className="relative py-24 sm:py-32 overflow-hidden bg-[#261F1A]"
        aria-labelledby="cta-heading"
      >
        <Image
          src="/images/banners/hero-aravalli-banner.jpg"
          alt="Sunlit Aravalli Greens architectural living pavilion"
          fill
          unoptimized
          className="object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0 bg-[#1F1915]/68"
          aria-hidden="true"
        />

        <div className="relative z-10 container-main text-center">
          <ScrollReveal className="max-w-xl mx-auto">
            <h2
              id="cta-heading"
              className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.1] text-white mb-4"
            >
              Elevate Your Living Experience
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
              From a tailored interior upgrade to a ground-up residence, we design spaces built
              for modern living and lasting value.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-semibold text-xs sm:text-sm px-7 py-4 rounded-[2px] shadow-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-xl"
            >
              <span>Free Consultation</span>
              <CircleArrowIcon className="w-4 h-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
