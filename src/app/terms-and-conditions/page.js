import ScrollReveal from "@/components/ScrollReveal";
import { siteConfig } from "@/data/site";
import { generateOrganizationSchema, generateBreadcrumbSchema } from "@/components/StructuredData";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for Aravalli Greens Residence website — covering website usage, architectural/design intellectual property, project representation disclaimers, and governing jurisdiction (New Delhi, India).",
  alternates: {
    canonical: "/terms-and-conditions"
  },
  openGraph: {
    title: "Terms & Conditions | Aravalli Greens Residence",
    description: "Our terms and conditions covering website usage, intellectual property, and governing law.",
    url: "https://aravalligreens.in/terms-and-conditions",
    images: ["/og-terms.svg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Aravalli Greens Residence",
    description: "Our terms and conditions covering website usage, intellectual property, and governing law.",
    images: ["/og-terms.svg"]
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
    { label: "Terms & Conditions", href: "https://aravalligreens.in/terms-and-conditions" }
  ])
];

const lastUpdated = "December 3, 2026";

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="bg-stone-50 pt-28 pb-16 lg:pt-32 lg:pb-24" aria-labelledby="terms-heading">
        <div className="container-main">
          <ScrollReveal immediate className="text-center max-w-2xl mx-auto">
            <span className="caption text-terracotta-600">Legal</span>
            <h1 id="terms-heading" className="heading-1 mt-2 mb-4">Terms & Conditions</h1>
            <p className="body-lg text-stone-600">Last updated: {lastUpdated}</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="terms-content-heading">
        <div className="container-main">
          <div className="max-w-3xl mx-auto space-y-12">
            <ScrollReveal>
              <section aria-labelledby="acceptance-heading">
                <h2 id="acceptance-heading" className="heading-3 mb-4">Acceptance of Terms</h2>
                <p className="body-base mb-4">
                  By accessing and using the website <a href={siteConfig.url} className="text-terracotta-600 hover:underline" rel="noopener noreferrer">{siteConfig.url}</a> (&ldquo;Website&rdquo;), you agree to be bound by these Terms and Conditions (&ldquo;Terms&rdquo;), all applicable laws and regulations. If you do not agree with any part of these Terms, you may not use the Website.
                </p>
                <p className="body-base">
                  These Terms apply to all visitors, users, and others who access or use the Website.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <section aria-labelledby="services-heading">
                <h2 id="services-heading" className="heading-3 mb-4">Services Description</h2>
                <p className="body-base mb-4">
                  Aravalli Greens Residence provides architectural services including residential architecture, interior design, and real estate development consulting. The Website serves as a portfolio showcase and information platform. Specific service engagements are governed by separate written agreements.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <section aria-labelledby="ip-heading">
                <h2 id="ip-heading" className="heading-3 mb-4">Intellectual Property Rights</h2>
                <h3 className="heading-4 mb-3">Our Content</h3>
                <p className="body-base mb-4">
                  All content on this Website — including but not limited to text, images, graphics, photographs, project descriptions, drawings, renderings, logos, and design — is the intellectual property of Aravalli Greens Residence or its licensors, protected by Indian and international copyright laws.
                </p>
                <p className="body-base mb-6">
                  You may not reproduce, distribute, modify, create derivative works, publicly display, or commercially exploit any content without our prior written permission.
                </p>

                <h3 className="heading-4 mb-3">Project Imagery & Representation</h3>
                <p className="body-base mb-4">
                  Project photographs, renderings, and drawings are presented for portfolio demonstration purposes. They represent the design intent and completed work at the time of photography. Actual built conditions may vary due to construction tolerances, material variations, client modifications, and the passage of time.
                </p>
                <p className="body-base mb-4">
                  Third-party credits (photographers, consultants, collaborators) are acknowledged where applicable. Unauthorized use of project imagery infringes on both our rights and those of our collaborators.
                </p>

                <h3 className="heading-4 mb-3">Trademarks</h3>
                <p className="body-base mb-4">
                  &ldquo;Aravalli Greens Residence&rdquo;, the AG logo, and associated branding are trademarks of Aravalli Greens Residence. Unauthorized use is prohibited.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <section aria-labelledby="disclaimers-heading">
                <h2 id="disclaimers-heading" className="heading-3 mb-4">Disclaimers</h2>
                <h3 className="heading-4 mb-3">No Professional Advice</h3>
                <p className="body-base mb-4">
                  The information on this Website is for general informational purposes only and does not constitute professional architectural, legal, or financial advice. You should consult qualified professionals for advice specific to your situation.
                </p>

                <h3 className="heading-4 mb-3">Accuracy of Information</h3>
                <p className="body-base mb-4">
                  While we strive to keep information accurate and up-to-date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the Website or its content.
                </p>

                <h3 className="heading-4 mb-3">Project Outcomes</h3>
                <p className="body-base mb-4">
                  Past project results do not guarantee future outcomes. Each project is unique and subject to site conditions, regulatory approvals, budget constraints, client requirements, and market conditions.
                </p>

                <h3 className="heading-4 mb-3">Third-Party Links</h3>
                <p className="body-base mb-4">
                  The Website may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of any third-party sites.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <section aria-labelledby="user-conduct-heading">
                <h2 id="user-conduct-heading" className="heading-3 mb-4">User Conduct</h2>
                <p className="body-base mb-4">You agree not to:</p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li>Use the Website for any unlawful purpose</li>
                  <li>Attempt to gain unauthorized access to any portion of the Website</li>
                  <li>Interfere with or disrupt the Website&apos;s functionality</li>
                  <li>Transmit viruses, malware, or harmful code</li>
                  <li>Scrape, crawl, or extract data without permission</li>
                  <li>Impersonate any person or entity</li>
                  <li>Submit false or misleading information through forms</li>
                </ul>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={500}>
              <section aria-labelledby="forms-heading">
                <h2 id="forms-heading" className="heading-3 mb-4">Form Submissions</h2>
                <p className="body-base mb-4">
                  By submitting information through our Contact or Career forms, you:
                </p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li>Confirm the information is accurate and complete</li>
                  <li>Grant us permission to use the information for the stated purpose (project inquiry response, career evaluation)</li>
                  <li>Agree to receive communications related to your submission</li>
                  <li>Understand that form submissions do not create a contractual relationship</li>
                </ul>
                <p className="body-base">
                  We reserve the right to decline any inquiry or application at our discretion.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={600}>
              <section aria-labelledby="limitation-heading">
                <h2 id="limitation-heading" className="heading-3 mb-4">Limitation of Liability</h2>
                <p className="body-base mb-4">
                  To the maximum extent permitted by law, Aravalli Greens Residence shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, use, goodwill, or other intangible losses, resulting from:
                </p>
                <ul className="list-disc list-inside space-y-2 body-base mb-6" role="list">
                  <li>Your access to or inability to access the Website</li>
                  <li>Any conduct or content of third parties on the Website</li>
                  <li>Any content obtained from the Website</li>
                  <li>Unauthorized access, use, or alteration of your transmissions</li>
                </ul>
                <p className="body-base">
                  Our total liability for any claim arising from these Terms or the Website shall not exceed INR 10,000 or the amount paid by you for services (if any), whichever is greater.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={700}>
              <section aria-labelledby="indemnification-heading">
                <h2 id="indemnification-heading" className="heading-3 mb-4">Indemnification</h2>
                <p className="body-base mb-4">
                  You agree to indemnify, defend, and hold harmless Aravalli Greens Residence, its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses (including reasonable legal fees) arising from your use of the Website, violation of these Terms, or infringement of any third-party rights.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={800}>
              <section aria-labelledby="jurisdiction-heading">
                <h2 id="jurisdiction-heading" className="heading-3 mb-4">Governing Law & Jurisdiction</h2>
                <p className="body-base mb-4">
                  These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles.
                </p>
                <p className="body-base mb-4">
                  Any dispute arising out of or relating to these Terms or the Website shall be subject to the exclusive jurisdiction of the courts of <strong>New Delhi, India</strong>.
                </p>
                <p className="body-base mb-4">
                  If any provision of these Terms is found to be unenforceable, the remaining provisions shall continue in full force and effect.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={900}>
              <section aria-labelledby="changes-heading">
                <h2 id="changes-heading" className="heading-3 mb-4">Changes to Terms</h2>
                <p className="body-base mb-4">
                  We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting on this page with an updated &ldquo;Last updated&rdquo; date. Your continued use of the Website constitutes acceptance of the revised Terms.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={1000}>
              <section aria-labelledby="contact-legal-heading">
                <h2 id="contact-legal-heading" className="heading-3 mb-4">Contact Information</h2>
                <p className="body-base mb-4">For questions about these Terms, contact us:</p>
                <address className="not-italic body-base">
                  <p><strong>Aravalli Greens Residence</strong></p>
                  <p>{siteConfig.address.full}</p>
                  <p>Phone: <a href={`tel:${siteConfig.phone}`} className="text-terracotta-600 hover:underline">{siteConfig.phone}</a></p>
                  <p>Email: <a href={`mailto:${siteConfig.email}`} className="text-terracotta-600 hover:underline">{siteConfig.email}</a></p>
                </address>
              </section>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}