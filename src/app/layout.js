import { DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans-loaded",
  display: "swap"
});

export const metadata = {
  metadataBase: new URL("https://aravalligreens.in"),
  title: {
    default: "Aravalli Greens Residence | Architecture, Interior Design & Real Estate, New Delhi",
    template: "%s | Aravalli Greens Residence"
  },
  description: "Aravalli Greens Residence - Premier architectural practice in New Delhi specializing in residential architecture, interior design, and real estate developments. Located at Plot 18, Hauz Khas Enclave, New Delhi 110016.",
  keywords: ["architecture", "interior design", "real estate", "New Delhi", "residential architecture", "Aravalli Greens", "Hauz Khas", "Vasant Vihar"],
  authors: [{ name: "Aravalli Greens Residence" }],
  creator: "Aravalli Greens Residence",
  publisher: "Aravalli Greens Residence",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://aravalligreens.in",
    siteName: "Aravalli Greens Residence",
    title: "Aravalli Greens Residence | Architecture, Interior Design & Real Estate, New Delhi",
    description: "Premier architectural practice in New Delhi specializing in residential architecture, interior design, and real estate developments.",
    images: [
      {
        url: "/og-default.svg",
        width: 1200,
        height: 630,
        alt: "Aravalli Greens Residence - Architecture & Design Studio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Aravalli Greens Residence | Architecture, Interior Design & Real Estate",
    description: "Premier architectural practice in New Delhi specializing in residential architecture, interior design, and real estate developments.",
    images: ["/og-default.svg"],
    creator: "@aravalligreens"
  },
  alternates: {
    canonical: "/"
  },
  verification: {
    google: "google-site-verification-code",
    other: {
      "me": "https://instagram.com/aravalligreens"
    }
  }
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans text-stone-900 bg-[#FAF8F5] overflow-x-hidden"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-stone-900 text-white rounded-lg"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1" role="main">
          {children}
        </main>
        <Footer />
        <ScrollToTopButton />
      </body>
    </html>
  );
}