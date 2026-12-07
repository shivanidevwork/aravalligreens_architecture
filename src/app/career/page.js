import { generateOrganizationSchema, generateBreadcrumbSchema } from "@/components/StructuredData";
import ClientCareer from "./ClientCareer";

export const metadata = {
  title: "Career",
  description:
    "Join Aravalli Greens Residence — explore open positions for architects and interior designers in New Delhi. Junior Interior Architect, Senior Project Architect, and Architectural Intern roles available.",
  alternates: {
    canonical: "/career"
  },
  openGraph: {
    title: "Career | Aravalli Greens Residence",
    description: "Open positions at our New Delhi studio. Join our team of architects and designers.",
    url: "https://aravalligreens.in/career",
    images: ["/og-career.svg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Career | Aravalli Greens Residence",
    description: "Open positions at our New Delhi studio. Join our team of architects and designers.",
    images: ["/og-career.svg"]
  }
};

const structuredData = [
  generateOrganizationSchema({
    name: "Aravalli Greens Residence",
    url: "https://aravalligreens.in",
    description: "Architecture, Interior Design & Real Estate Showcase"
  }),
  generateBreadcrumbSchema([
    { label: "Home", href: "https://aravalligreens.in/" },
    { label: "Career", href: "https://aravalligreens.in/career" }
  ])
];

export default function CareerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ClientCareer />
    </>
  );
}