"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenuPath, setOpenMenuPath] = useState(null);
  const pathname = usePathname();
  const isMobileMenuOpen = openMenuPath === pathname;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpenMenuPath(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const navLinks = siteConfig.navigation;
  const hasDarkHero =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/projects" ||
    pathname === "/gallery" ||
    pathname === "/career" ||
    pathname === "/contact" ||
    pathname.startsWith("/projects/");
  const isHomeHeroTop = hasDarkHero && !isScrolled && !isMobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isHomeHeroTop
          ? "bg-transparent border-b border-white/15"
          : "bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100"
      }`}
      role="banner"
    >
      <nav
        className="container mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link
            href="/"
            className={`flex items-center gap-2.5 font-sans text-lg sm:text-xl font-bold tracking-tight transition-colors focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 rounded px-1 ${
              isHomeHeroTop
                ? "text-white hover:text-white/80"
                : "text-stone-900 hover:text-stone-700"
            }`}
            aria-label="Aravalli Greens Residence - Home"
          >
            <span
              className={`inline-flex items-center justify-center w-8 h-8 rounded-[2px] text-xs font-sans font-bold tracking-wider ${
                isHomeHeroTop
                  ? "bg-white text-stone-900"
                  : "bg-stone-900 text-white"
              }`}
            >
              AG
            </span>
            <span className="uppercase tracking-[0.06em]">Aravalli Greens</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group text-xs font-semibold uppercase tracking-widest transition-colors relative py-2 focus:outline-none focus:ring-0 focus:ring-transparent focus:ring-offset-0 rounded ${
                    isHomeHeroTop
                      ? isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                      : isActive
                      ? "text-terracotta-600"
                      : "text-stone-700 hover:text-stone-900"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHomeHeroTop
                        ? isActive
                          ? "w-full bg-white"
                          : "w-0 bg-white group-hover:w-full"
                        : isActive
                        ? "w-full bg-terracotta-600"
                        : "w-0 bg-stone-900 group-hover:w-full"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={`hidden lg:inline-flex px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 rounded-[2px] focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 ${
                isHomeHeroTop
                  ? "bg-white text-stone-950 hover:bg-stone-100"
                  : "text-white bg-stone-900 hover:bg-stone-700"
              }`}
            >
              Request A Quote
            </Link>
            <button
              type="button"
              className={`lg:hidden p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 rounded-md ${
                isHomeHeroTop
                  ? "text-white hover:bg-white/10"
                  : "text-stone-700 hover:text-stone-900 hover:bg-stone-100"
              }`}
              onClick={() => setOpenMenuPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
          }`}
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="py-4 space-y-1 border-t border-stone-100">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  tabIndex={isMobileMenuOpen ? 0 : -1}
                  className={`block px-3 py-2.5 text-base font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-stone-900 ${
                    isActive
                      ? "bg-terracotta-50 text-terracotta-700"
                      : "text-stone-700 hover:text-stone-900 hover:bg-stone-50"
                  }`}
                  onClick={() => setOpenMenuPath(null)}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                href="/contact"
                tabIndex={isMobileMenuOpen ? 0 : -1}
                className="block px-5 py-3 text-center text-base font-medium text-white bg-stone-900 hover:bg-stone-700 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-stone-900"
                onClick={() => setOpenMenuPath(null)}
              >
                Request Consultation
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}