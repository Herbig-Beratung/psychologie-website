"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

const serviceLinks = [
  { href: "/neuropsychologie", label: "Neuropsychologische Themen" },
  { href: "/verkehrspsychologie", label: "Verkehrspsychologische Themen" },
  { href: "/gutachten", label: "Gutachten" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const menuId = useId();

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  const servicesActive = serviceLinks.some((link) => isActive(link.href));

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handlePointer(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between" aria-label="Hauptnavigation">
        <Link href="/" className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 rounded-lg">
          <Image
            src="/lukas-herbig.png"
            alt="Lukas Herbig"
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover ring-1 ring-border"
          />
          <div className="flex flex-col">
            <span className="text-base sm:text-xl font-semibold text-primary-dark tracking-tight">
              Herbig Beratung
            </span>
            <span className="text-[10px] sm:text-xs text-muted tracking-wide uppercase">
              Psychologische Beratung
            </span>
          </div>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link
              href="/"
              className={`text-sm font-medium transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 rounded ${
                pathname === "/"
                  ? "text-primary border-b-2 border-secondary pb-0.5"
                  : "text-muted"
              }`}
            >
              Home
            </Link>
          </li>
          <li ref={dropdownRef} className="relative">
            <button
              type="button"
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 rounded ${
                servicesActive
                  ? "text-primary border-b-2 border-secondary pb-0.5"
                  : "text-muted"
              }`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              aria-controls={menuId}
              onClick={() => setServicesOpen((open) => !open)}
            >
              Leistungen
              <svg
                className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {servicesOpen && (
              <ul
                id={menuId}
                className="absolute left-0 top-full mt-3 min-w-64 rounded-xl border border-border bg-card shadow-md py-2"
              >
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block px-4 py-2.5 text-sm transition-colors hover:bg-primary-light/50 focus-visible:outline-none focus-visible:bg-primary-light/50 ${
                        isActive(link.href) ? "text-primary font-medium" : "text-muted"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li>
            <Link
              href="/about"
              className={`text-sm font-medium transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 rounded ${
                isActive("/about")
                  ? "text-primary border-b-2 border-secondary pb-0.5"
                  : "text-muted"
              }`}
            >
              Über mich
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className={`text-sm font-medium transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 rounded ${
                isActive("/contact")
                  ? "text-primary border-b-2 border-secondary pb-0.5"
                  : "text-muted"
              }`}
            >
              Kontakt
            </Link>
          </li>
        </ul>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center px-5 py-2.5 bg-secondary text-white text-sm font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40"
        >
          Erstgespräch vereinbaren
        </Link>

        <button
          type="button"
          className="md:hidden flex flex-col justify-center gap-1.5 min-h-11 min-w-11 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 rounded"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={mobileMenuOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-foreground transition-transform duration-200 ${
              mobileMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-foreground transition-opacity duration-200 ${
              mobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-foreground transition-transform duration-200 ${
              mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <ul className="flex flex-col px-6 py-4 gap-4">
            <li>
              <Link
                href="/"
                className={`flex items-center min-h-11 text-base font-medium transition-colors duration-200 ${
                  pathname === "/" ? "text-primary" : "text-muted"
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <button
                type="button"
                className={`flex w-full min-h-11 items-center justify-between text-base font-medium transition-colors duration-200 ${
                  servicesActive ? "text-primary" : "text-muted"
                }`}
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((open) => !open)}
              >
                Leistungen
                <svg
                  className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileServicesOpen && (
                <ul className="mt-3 ml-3 flex flex-col gap-3 border-l border-border pl-4">
                  {serviceLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`flex items-center min-h-11 text-sm font-medium ${
                          isActive(link.href) ? "text-primary" : "text-muted"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <Link
                href="/about"
                className={`flex items-center min-h-11 text-base font-medium transition-colors duration-200 ${
                  isActive("/about") ? "text-primary" : "text-muted"
                }`}
              >
                Über mich
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={`flex items-center min-h-11 text-base font-medium transition-colors duration-200 ${
                  isActive("/contact") ? "text-primary" : "text-muted"
                }`}
              >
                Kontakt
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 bg-secondary text-white text-sm font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200"
              >
                Erstgespräch vereinbaren
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
