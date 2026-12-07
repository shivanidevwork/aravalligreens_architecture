import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectGallery from "@/components/ProjectGallery";
import { siteConfig } from "@/data/site";
import { projects, getProjectBySlug, getPrevNextProjects } from "@/data/projects";
import {
  generateOrganizationSchema,
  generateBreadcrumbSchema,
  generateProjectSchema,
  generateResidenceSchema
} from "@/components/StructuredData";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.seo.title,
    description: project.seo.description,
    alternates: {
      canonical: `/projects/${project.slug}`
    },
    openGraph: {
      title: project.seo.title,
      description: project.seo.description,
      url: `https://aravalligreens.in/projects/${project.slug}`,
      images: project.seo.ogImage ? [{ url: project.seo.ogImage }] : [],
      type: "article"
    },
    twitter: {
      card: "summary_large_image",
      title: project.seo.title,
      description: project.seo.description,
      images: project.seo.ogImage ? [project.seo.ogImage] : []
    }
  };
}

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

export default async function ProjectDetailPage({ params }) {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);
  const { prev, next } = getPrevNextProjects(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const structuredData = [
    generateOrganizationSchema(siteConfig),
    generateBreadcrumbSchema([
      { label: "Home", href: "https://aravalligreens.in/" },
      { label: "Projects", href: "https://aravalligreens.in/projects" },
      { label: project.name, href: `https://aravalligreens.in/projects/${project.slug}` }
    ]),
    generateProjectSchema(project, siteConfig),
    generateResidenceSchema(project, siteConfig)
  ];

  const summarySpecs = [
    { label: "Project Name", value: project.name },
    { label: "Location", value: project.location.split(",").slice(0, 2).join(", ") },
    { label: "Area", value: project.area },
    { label: "Year", value: project.completionYear },
    { label: "Category", value: project.category }
  ];

  return (
    <div className="bg-white text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* 1. Full-Bleed Dark Editorial Hero Banner matching Home Standard */}
      <section
        className="relative min-h-[76vh] lg:min-h-[82vh] flex flex-col justify-between overflow-hidden pt-28 pb-10 sm:pb-12 lg:pb-14 bg-[#181818]"
        aria-labelledby="project-hero-heading"
      >
        <Image
          src={project.heroImage}
          alt={`${project.name} — ${project.category} in ${project.location}`}
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141414]/88 via-[#141414]/55 to-[#141414]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141414]/80 via-transparent to-[#141414]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 container-main pt-4 sm:pt-8">
          <ScrollReveal immediate className="max-w-3xl">
            <nav
              className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-widest text-white/70 mb-6"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-white transition-colors">
                Projects
              </Link>
              <span>/</span>
              <span className="text-white">{project.name}</span>
            </nav>

            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-white/15 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider rounded-[2px] border border-white/25">
                {project.category}
              </span>
              <span className="px-3 py-1 bg-white/15 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider rounded-[2px] border border-white/25">
                {project.area}
              </span>
              <span className="px-3 py-1 bg-white text-stone-950 text-[11px] font-semibold uppercase tracking-wider rounded-[2px]">
                {project.status}
              </span>
            </div>

            <h1
              id="project-hero-heading"
              className="font-sans text-4xl sm:text-5xl lg:text-[4rem] xl:text-[4.5rem] font-bold uppercase tracking-[-0.025em] leading-[1.02] text-white mb-5"
            >
              {project.name}
            </h1>

            <p className="font-sans text-sm sm:text-base text-white/85 max-w-xl mb-8">
              {project.location}
            </p>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-sans font-semibold text-sm px-6 py-3.5 rounded-[2px] shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Inquire Similar Commission</span>
              <CircleArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="relative z-10 container-main pt-10 flex items-end justify-between gap-6">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/65">
            Case Study · {project.completionYear}
          </span>
          <div className="font-sans text-[clamp(2.2rem,6.5vw,6.75rem)] font-bold uppercase tracking-[-0.02em] leading-[0.88] text-white select-none whitespace-nowrap">
            {project.completionYear}
          </div>
        </div>
      </section>

      {/* 2. Summary Spec Strip */}
      <section className="bg-[#F7F6F4] border-b border-stone-200/80" aria-label="Project summary specifications">
        <div className="container-main">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-stone-200/80">
            {summarySpecs.map((item) => (
              <div key={item.label} className="py-6 sm:px-5 first:pl-0 last:pr-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                  {item.label}
                </p>
                <p className="font-sans text-sm sm:text-base font-semibold text-stone-900 mt-1.5">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Editorial Monograph & Sticky Specs Sidebar */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white" aria-labelledby="specs-heading">
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14">
            <div className="lg:col-span-8 space-y-14">
              <ScrollReveal>
                <div className="group relative aspect-[16/10] rounded-[2px] overflow-hidden bg-stone-100 border border-stone-200/80">
                  <Image
                    src={project.heroImage}
                    alt={`${project.name} — primary architectural view in ${project.location}`}
                    fill
                    unoptimized
                    className="object-cover img-hover-smooth"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={80}>
                <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 mb-3">
                  <span className="w-8 h-px bg-stone-300" />
                  01 · Concept &amp; Brief
                </span>
                <h2
                  id="specs-heading"
                  className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-stone-900 mb-6"
                >
                  Design Narrative
                </h2>
                <div className="space-y-5">
                  <p className="text-base sm:text-lg font-medium text-stone-800 leading-relaxed">
                    {project.description}
                  </p>
                  {project.designNarrative.split("\n\n").map((paragraph, index) => (
                    <p key={index} className="text-sm sm:text-base text-stone-600 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={120}>
                <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 mb-3">
                  <span className="w-8 h-px bg-stone-300" />
                  02 · Program
                </span>
                <h3 className="font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-stone-900 mb-6">
                  Spatial Highlights
                </h3>
                <ul className="grid sm:grid-cols-2 gap-4" role="list">
                  {project.spatialHighlights.map((highlight, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3.5 p-5 bg-[#F7F6F4] border border-stone-200/70 rounded-[2px]"
                    >
                      <span className="font-sans text-xs font-bold text-stone-400 pt-0.5">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-medium text-stone-800 leading-relaxed">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal delay={160}>
                <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 mb-3">
                  <span className="w-8 h-px bg-stone-300" />
                  03 · Visual Documentation
                </span>
                <h3 className="font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-stone-900 mb-6">
                  Project Gallery
                </h3>
                <ProjectGallery project={project} />
              </ScrollReveal>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="lg:sticky lg:top-28 space-y-6">
                <ScrollReveal>
                  <div className="bg-[#F7F6F4] border border-stone-200/80 rounded-[2px] p-7">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500 mb-2">
                      Technical Ledger
                    </span>
                    <h3 className="font-sans text-xl font-semibold text-stone-900 mb-6">
                      Key Specifications
                    </h3>
                    <dl className="space-y-3.5">
                      {Object.entries(project.keySpecs).map(([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between gap-4 pb-3 border-b border-stone-200/80 last:border-0 last:pb-0"
                        >
                          <dt className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                            {key}
                          </dt>
                          <dd className="font-medium text-stone-900 text-right text-xs sm:text-sm">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={90}>
                  <div className="relative bg-[#181615] text-white rounded-[2px] p-8 overflow-hidden">
                    <h3 className="font-sans text-xl font-semibold text-white mb-3">
                      Inquire About This Project
                    </h3>
                    <p className="text-sm text-stone-300 leading-relaxed mb-6">
                      Interested in a similar commission in Delhi NCR? Let&apos;s discuss your site,
                      program, and architectural brief.
                    </p>
                    <Link
                      href="/contact"
                      className="group inline-flex w-full items-center justify-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-[2px] transition-colors"
                    >
                      <span>Contact Our Studio</span>
                      <CircleArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </ScrollReveal>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. Previous / Next Project Navigation */}
      {(prev || next) && (
        <section
          className="py-16 sm:py-20 bg-[#F7F6F4] border-t border-stone-200/80"
          aria-labelledby="nav-heading"
        >
          <div className="container-main">
            <ScrollReveal>
              <h2 id="nav-heading" className="sr-only">
                Project Navigation
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {prev && (
                  <Link
                    href={`/projects/${prev.slug}`}
                    className="group bg-white border border-stone-200/80 rounded-[2px] p-6 sm:p-7 hover:border-stone-400 hover:-translate-y-1 hover:shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col sm:flex-row gap-5 items-center"
                  >
                    <div className="relative w-full sm:w-36 aspect-[16/10] rounded-[2px] overflow-hidden bg-stone-100 flex-shrink-0">
                      <Image
                        src={prev.thumbnail}
                        alt={prev.name}
                        fill
                        unoptimized
                        className="object-cover img-hover-smooth"
                      />
                    </div>
                    <div className="flex-1 w-full">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400 block mb-1">
                        ← Previous Project
                      </span>
                      <h3 className="font-sans text-lg font-semibold text-stone-900 group-hover:text-terracotta-600 transition-colors">
                        {prev.name}
                      </h3>
                      <p className="text-xs text-stone-500 mt-1">
                        {prev.location.split(",")[0]} · {prev.completionYear}
                      </p>
                    </div>
                  </Link>
                )}

                {next && (
                  <Link
                    href={`/projects/${next.slug}`}
                    className={`group bg-white border border-stone-200/80 rounded-[2px] p-6 sm:p-7 hover:border-stone-400 hover:-translate-y-1 hover:shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col sm:flex-row-reverse gap-5 items-center ${
                      !prev ? "md:col-start-2" : ""
                    }`}
                  >
                    <div className="relative w-full sm:w-36 aspect-[16/10] rounded-[2px] overflow-hidden bg-stone-100 flex-shrink-0">
                      <Image
                        src={next.thumbnail}
                        alt={next.name}
                        fill
                        unoptimized
                        className="object-cover img-hover-smooth"
                      />
                    </div>
                    <div className="flex-1 w-full sm:text-right">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400 block mb-1">
                        Next Project →
                      </span>
                      <h3 className="font-sans text-lg font-semibold text-stone-900 group-hover:text-terracotta-600 transition-colors">
                        {next.name}
                      </h3>
                      <p className="text-xs text-stone-500 mt-1">
                        {next.location.split(",")[0]} · {next.completionYear}
                      </p>
                    </div>
                  </Link>
                )}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}
    </div>
  );
}
