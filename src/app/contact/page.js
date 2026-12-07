import Image from "next/image";
import { siteConfig } from "@/data/site";
import { generateOrganizationSchema, generateBreadcrumbSchema } from "@/components/StructuredData";
import ScrollReveal from "@/components/ScrollReveal";
import ClientContact from "./ClientContact";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Aravalli Greens Residence — Plot 18, Hauz Khas Enclave, New Delhi 110016. Phone: +91 11 4099 2210, Email: hello@aravalligreens.in. Project inquiry form available.",
  alternates: {
    canonical: "/contact"
  },
  openGraph: {
    title: "Contact Us | Aravalli Greens Residence",
    description: "Get in touch with our New Delhi studio for architectural consultations.",
    url: "https://aravalligreens.in/contact",
    images: ["/og-contact.svg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Aravalli Greens Residence",
    description: "Get in touch with our New Delhi studio for architectural consultations.",
    images: ["/og-contact.svg"]
  }
};

const structuredData = [
  generateOrganizationSchema(siteConfig),
  generateBreadcrumbSchema([
    { label: "Home", href: "https://aravalligreens.in/" },
    { label: "Contact Us", href: "https://aravalligreens.in/contact" }
  ])
];

export default function ContactPage() {
  return (
    <div className="bg-white text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Full-Bleed Dark Editorial Hero Banner matching Home Standard */}
      <section
        className="relative min-h-[76vh] lg:min-h-[82vh] flex flex-col justify-between overflow-hidden pt-28 pb-10 sm:pb-12 lg:pb-14 bg-[#181818]"
        aria-labelledby="contact-hero-heading"
      >
        <Image
          src="/images/banners/cta-twilight-banner.jpg"
          alt="Aravalli Greens Residence twilight architectural panorama"
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141414]/88 via-[#141414]/52 to-[#141414]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141414]/78 via-transparent to-[#141414]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 container-main pt-6 sm:pt-10 lg:pt-12">
          <ScrollReveal immediate className="max-w-4xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75 mb-5">
              <span className="w-8 h-px bg-white/40" />
              Get In Touch · Hauz Khas Enclave
            </span>
            <h1
              id="contact-hero-heading"
              className="font-sans text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-bold uppercase tracking-[-0.025em] leading-[1.0] text-white mb-6"
            >
              LET&apos;S START
               
              A PROJECT
              <br />
              TOGETHER
            </h1>
            <p className="font-sans text-sm sm:text-base text-white/85 leading-relaxed max-w-lg mb-8">
              Whether you have a site in Vasant Vihar, a residential interior commission, or a real
              estate development in Delhi NCR, our Hauz Khas Enclave studio is ready to listen.
            </p>
            <a
              href="#inquiry-form"
              className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-sans font-semibold text-sm px-6 py-4 rounded-[2px] shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Send Inquiry</span>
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
            </a>
          </ScrollReveal>
        </div>z

        <div className="relative z-10 container-main pt-10 flex items-end justify-end gap-6">    
          <div className="font-sans text-[clamp(2.4rem,7.2vw,7.4rem)] font-bold uppercase tracking-[-0.02em] leading-[0.88] text-white select-none whitespace-nowrap">
            CONTACT
          </div>
        </div>
      </section>

      <ClientContact />
    </div>
  );
}
