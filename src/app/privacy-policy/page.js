import ScrollReveal from "@/components/ScrollReveal";
import { siteConfig } from "@/data/site";
import { generateOrganizationSchema, generateBreadcrumbSchema } from "@/components/StructuredData";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Aravalli Greens Residence — covering website data collection, inquiry and career form handling, cookies, analytics, and contact information for data queries in New Delhi.",
  alternates: {
    canonical: "/privacy-policy"
  },
  openGraph: {
    title: "Privacy Policy | Aravalli Greens Residence",
    description: "Our privacy policy covering data collection, form handling, cookies, and your rights.",
    url: "https://aravalligreens.in/privacy-policy",
    images: ["/og-privacy.svg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Aravalli Greens Residence",
    description: "Our privacy policy covering data collection, form handling, cookies, and your rights.",
    images: ["/og-privacy.svg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

const structuredData = [
  generateOrganizationSchema(siteConfig),
  generateBreadcrumbSchema([
    { label: "Home", href: "https://aravalligreens.in/" },
    { label: "Privacy Policy", href: "https://aravalligreens.in/privacy-policy" }
  ])
];

const lastUpdated = "December 3, 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="bg-stone-50 pt-28 pb-16 lg:pt-32 lg:pb-24" aria-labelledby="privacy-heading">
        <div className="container-main">
          <ScrollReveal immediate className="text-center max-w-2xl mx-auto">
            <span className="caption text-terracotta-600">Legal</span>
            <h1 id="privacy-heading" className="heading-1 mt-2 mb-4">Privacy Policy</h1>
            <p className="body-lg text-stone-600">Last updated: {lastUpdated}</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="privacy-content-heading">
        <div className="container-main">
          <div className="max-w-3xl mx-auto space-y-12">
            <ScrollReveal>
              <section aria-labelledby="intro-heading">
                <h2 id="intro-heading" className="heading-3 mb-4">Introduction</h2>
                <p className="body-base mb-4">
                  Aravalli Greens Residence (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <a href={siteConfig.url} className="text-terracotta-600 hover:underline" rel="noopener noreferrer">{siteConfig.url}</a> and use our services.
                </p>
                <p className="body-base">
                  Please read this policy carefully. If you do not agree with the terms of this policy, please do not access the site or use our services.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <section aria-labelledby="collection-heading">
                <h2 id="collection-heading" className="heading-3 mb-4">Information We Collect</h2>
                <h3 className="heading-4 mb-3">Personal Information</h3>
                <p className="body-base mb-4">We collect personal information that you voluntarily provide to us when you:</p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li>Submit a project inquiry through our Contact form</li>
                  <li>Apply for a position through our Career application form</li>
                  <li>Subscribe to our newsletter (if applicable)</li>
                  <li>Contact us directly via phone or email</li>
                </ul>
                <p className="body-base mb-4">The personal information we may collect includes:</p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li>Full name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Project details and requirements</li>
                  <li>Professional experience and qualifications (for career applications)</li>
                  <li>Portfolio/resume URLs (for career applications)</li>
                  <li>Cover notes and messages</li>
                </ul>

                <h3 className="heading-4 mb-3">Automatic Data Collection</h3>
                <p className="body-base mb-4">When you visit our website, we may automatically collect certain information about your device and usage patterns:</p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li>IP address and geolocation (city/country level)</li>
                  <li>Browser type and version</li>
                  <li>Operating system</li>
                  <li>Referring website</li>
                  <li>Pages visited and time spent</li>
                  <li>Device identifiers</li>
                </ul>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <section aria-labelledby="usage-heading">
                <h2 id="usage-heading" className="heading-3 mb-4">How We Use Your Information</h2>
                <p className="body-base mb-4">We use the information we collect for the following purposes:</p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li>To respond to your project inquiries and provide architectural consultation</li>
                  <li>To evaluate career applications and contact candidates</li>
                  <li>To improve our website, services, and user experience</li>
                  <li>To send administrative communications (confirmations, updates)</li>
                  <li>To comply with legal obligations and protect our rights</li>
                  <li>To analyze website traffic and usage patterns (aggregated, anonymized)</li>
                </ul>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <section aria-labelledby="sharing-heading">
                <h2 id="sharing-heading" className="heading-3 mb-4">Information Sharing</h2>
                <p className="body-base mb-4">We do not sell your personal information. We may share your information only in the following circumstances:</p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li><strong>Service Providers:</strong> Third-party vendors who assist with website hosting, analytics, email delivery, and form processing (bound by confidentiality agreements)</li>
                  <li><strong>Legal Compliance:</strong> When required by law, court order, or governmental regulation</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets (with notice)</li>
                  <li><strong>Professional Collaborators:</strong> With your consent, we may share project inquiries with trusted consultants (structural engineers, landscape architects, etc.)</li>
                </ul>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <section aria-labelledby="cookies-heading">
                <h2 id="cookies-heading" className="heading-3 mb-4">Cookies & Analytics</h2>
                <p className="body-base mb-4">Our website uses cookies and similar tracking technologies to enhance your experience and analyze traffic:</p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li><strong>Essential Cookies:</strong> Required for website functionality (form submissions, navigation)</li>
                  <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our site (Google Analytics or similar)</li>
                  <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                </ul>
                <p className="body-base mb-4">You can control cookies through your browser settings. Disabling essential cookies may affect website functionality.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={500}>
              <section aria-labelledby="retention-heading">
                <h2 id="retention-heading" className="heading-3 mb-4">Data Retention</h2>
                <p className="body-base mb-4">We retain your personal information only as long as necessary for the purposes outlined in this policy:</p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li>Contact form submissions: 3 years from last contact</li>
                  <li>Career applications: 1 year from submission (or longer if you join our talent pool)</li>
                  <li>Analytics data: Aggregated data retained indefinitely; individual data per analytics provider policies</li>
                  <li>Legal obligations: As required by applicable law</li>
                </ul>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={600}>
              <section aria-labelledby="rights-heading">
                <h2 id="rights-heading" className="heading-3 mb-4">Your Rights</h2>
                <p className="body-base mb-4">Under applicable data protection laws (including India&apos;s DPDP Act 2023), you may have the following rights:</p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li><strong>Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Rectification:</strong> Request correction of inaccurate data</li>
                  <li><strong>Erasure:</strong> Request deletion of your data (subject to legal obligations)</li>
                  <li><strong>Restriction:</strong> Request limitation of processing</li>
                  <li><strong>Portability:</strong> Receive your data in a structured format</li>
                  <li><strong>Objection:</strong> Object to processing for direct marketing</li>
                </ul>
                <p className="body-base">To exercise these rights, contact us at <a href={`mailto:${siteConfig.email}`} className="text-terracotta-600 hover:underline">{siteConfig.email}</a> or write to our studio address.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={700}>
              <section aria-labelledby="security-heading">
                <h2 id="security-heading" className="heading-3 mb-4">Data Security</h2>
                <p className="body-base mb-4">We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission or electronic storage is 100% secure.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={800}>
              <section aria-labelledby="contact-heading">
                <h2 id="contact-heading" className="heading-3 mb-4">Contact Us</h2>
                <p className="body-base mb-4">If you have questions about this Privacy Policy or our data practices, please contact us:</p>
                <address className="not-italic body-base">
                  <p><strong>Aravalli Greens Residence</strong></p>
                  <p>{siteConfig.address.full}</p>
                  <p>Phone: <a href={`tel:${siteConfig.phone}`} className="text-terracotta-600 hover:underline">{siteConfig.phone}</a></p>
                  <p>Email: <a href={`mailto:${siteConfig.email}`} className="text-terracotta-600 hover:underline">{siteConfig.email}</a></p>
                </address>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={900}>
              <section aria-labelledby="changes-heading">
                <h2 id="changes-heading" className="heading-3 mb-4">Changes to This Policy</h2>
                <p className="body-base mb-4">We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised &ldquo;Last updated&rdquo; date. We encourage you to review this policy periodically.</p>
              </section>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}