import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { generateOrganizationSchema, generateBreadcrumbSchema } from "@/components/StructuredData";
import ScrollReveal from "@/components/ScrollReveal";
import ClientProjects from "./ClientProjects";

export const metadata = {
  title: "Projects",
  description:
    "Explore our portfolio of residential architecture, interior design, and real estate development projects across Delhi NCR. Featured: Aravalli Greens Residence, Vasant Vihar.",
  alternates: {
    canonical: "/projects"
  },
  openGraph: {
    title: "Projects | Aravalli Greens Residence",
    description:
      "Portfolio of residential architecture, interior design, and real estate projects in New Delhi.",
    url: "https://aravalligreens.in/projects",
    images: ["/og-projects.svg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Aravalli Greens Residence",
    description:
      "Portfolio of residential architecture, interior design, and real estate projects in New Delhi.",
    images: ["/og-projects.svg"]
  }
};

const structuredData = [
  generateOrganizationSchema(siteConfig),
  generateBreadcrumbSchema([
    { label: "Home", href: "https://aravalligreens.in/" },
    { label: "Projects", href: "https://aravalligreens.in/projects" }
  ])
];

export default function ProjectsPage() {
  return (
    <div className="bg-white text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Full-Bleed Dark Editorial Hero Banner matching Home Standard */}
      <section
        className="relative min-h-[76vh] lg:min-h-[82vh] flex flex-col justify-between overflow-hidden pt-28 pb-10 sm:pb-12 lg:pb-14 bg-[#181818]"
        aria-labelledby="projects-hero-heading"
      >
        <Image
          src="/images/banners/hero-aravalli-banner.jpg"
          alt="Selected residential architecture and interior projects in Delhi NCR"
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141414]/84 via-[#141414]/50 to-[#141414]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-transparent to-[#141414]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 container-main pt-6 sm:pt-10 lg:pt-12">
          <ScrollReveal immediate className="max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75 mb-5">
              <span className="w-8 h-px bg-white/40" />
              Our Work · Delhi NCR
            </span>
            <h1
              id="projects-hero-heading"
              className="font-sans text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-bold uppercase tracking-[-0.025em] leading-[1.0] text-white mb-6"
            >
              SELECTED
              <br />
              ARCHITECTURAL
              <br />
              WORKS
            </h1>
            <p className="font-sans text-sm sm:text-base text-white/85 leading-relaxed max-w-lg mb-8">
              A curated portfolio of residential architecture, interior design, and real estate
              developments across New Delhi and Gurugram, led by Aravalli Greens Residence.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-sans font-semibold text-sm px-6 py-4 rounded-[2px] shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Start Your Project</span>
              <svg
                className="w-4 h-4 text-stone-900 transition-transform duration-300 group-hover:translate-x-0.5"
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
            </Link>
          </ScrollReveal>
        </div>

        <div className="relative z-10 container-main pt-10 flex items-end justify-between gap-6">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/65">
            Residential · Interiors · Developments
          </span>
          <div className="font-sans text-[clamp(2.4rem,7.2vw,7.4rem)] font-bold uppercase tracking-[-0.02em] leading-[0.88] text-white select-none whitespace-nowrap">
            PORTFOLIO
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <section className="section-padding">
            <div className="container-main text-center text-stone-500">Loading portfolio…</div>
          </section>
        }
      >
        <ClientProjects />
      </Suspense>
    </div>
  );
}
