import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute:
      "Lukas Herbig – Psychologische Beratung in Berlin | Neuropsychologie, Verkehrspsychologie, Gutachten",
  },
  description:
    "Psychologische Beratung in Berlin: Neuropsychologie, Verkehrspsychologie und Gutachten. Fachlich fundiert, verständlich erklärt und aus der klinischen Praxis.",
};

const services = [
  {
    number: "01",
    title: "Neuropsychologische Themen",
    href: "/neuropsychologie",
    description:
      "Fortbildungen und Beratung für Pflegeeinrichtungen mit neurologisch erkrankten Bewohnern und Patienten.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.5 4.5c-1.8.3-3.2 1.8-3.4 3.6C4.4 8.5 3.5 10 3.5 11.8c0 1.4.7 2.6 1.8 3.4-.2.5-.3 1-.3 1.6 0 1.9 1.5 3.4 3.4 3.4.4 0 .8-.1 1.1-.2.6 1.1 1.8 1.8 3.1 1.8.4 0 .8-.1 1.1-.2"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M14.5 4.5c1.8.3 3.2 1.8 3.4 3.6 1.7.4 2.6 1.9 2.6 3.7 0 1.4-.7 2.6-1.8 3.4.2.5.3 1 .3 1.6 0 1.9-1.5 3.4-3.4 3.4-.4 0-.8-.1-1.1-.2-.6 1.1-1.8 1.8-3.1 1.8-.4 0-.8-.1-1.1-.2"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v14" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Verkehrspsychologische Themen",
    href: "/verkehrspsychologie",
    description:
      "Beratung rund um Fahreignung, Führerscheinverlust und MPU-Vorbereitung.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 16.5h16M6.5 16.5V18a1.5 1.5 0 01-3 0v-1.5M20.5 16.5V18a1.5 1.5 0 01-3 0v-1.5"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 16.5l1.2-5.2A2 2 0 018.15 9.8h7.7a2 2 0 011.95 1.5L19 16.5"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.5 13h9" />
        <circle cx="8" cy="16.5" r="0.6" fill="currentColor" />
        <circle cx="16" cy="16.5" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Gutachten",
    href: "/contact",
    description:
      "Psychologische Gutachten – Angebot im Aufbau. Sprechen Sie mich gern an.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 4.5h6.5L18 8v11.5a1 1 0 01-1 1H8a1 1 0 01-1-1V5.5a1 1 0 011-1z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.5 4.5V8H18" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.5 12h5M9.5 15h5" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-5 sm:py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:gap-10 lg:gap-16">
            <div className="order-1 md:order-2 flex flex-col items-center flex-1 mb-4 md:mb-0">
              <div className="w-[140px] h-[140px] sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden relative ring-4 ring-white/20">
                <Image
                  src="/lukas-herbig.png"
                  alt="Porträt von Lukas Herbig, Psychologe M. Sc."
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <Link
                href="/about"
                className="mt-6 hidden md:inline-flex items-center justify-center min-h-11 px-7 py-3 border border-white/40 text-white font-medium rounded-lg hover:bg-white/10 transition-colors duration-200 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Über mich
              </Link>
            </div>

            <div className="order-2 md:order-1 md:w-[55%] lg:w-[52%] shrink-0 text-center md:text-left">
              <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3 md:mb-4">
                Lukas Herbig · Psychologe M.&thinsp;Sc. · Berlin
              </p>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-3 sm:mb-4">
                Ihr Berater für psychologische Themen
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl mx-auto md:mx-0 leading-relaxed mb-5 sm:mb-10">
                Neuropsychologie, Verkehrspsychologie und psychologische
                Gutachten – fachlich fundiert, verständlich erklärt und aus der
                täglichen klinischen Praxis heraus.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:justify-start justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center min-h-11 px-7 py-3.5 sm:py-3 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  Kostenloses Erstgespräch vereinbaren
                </Link>
                <Link
                  href="/about"
                  className="md:hidden inline-flex items-center justify-center min-h-11 px-7 py-3 border border-white/40 text-white font-medium rounded-lg hover:bg-white/10 transition-colors duration-200 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  Über mich
                </Link>
                <a
                  href="tel:03098596064"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 text-white/70 hover:text-white transition-colors text-sm min-h-11 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  030 98596064
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leistungen */}
      <section id="leistungen" className="py-12 sm:py-16 md:py-20 bg-background scroll-mt-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-2 sm:mb-3">
              Leistungen
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Meine Leistungen im Überblick
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300 group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <p className="text-secondary text-xs font-semibold uppercase tracking-wider">
                    {service.number}
                  </p>
                  <div className="text-secondary">{service.icon}</div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-6 flex-1">
                  {service.description}
                </p>
                <span className="inline-flex items-center min-h-11 text-secondary text-sm font-medium group-hover:translate-x-1 transition-transform mt-auto">
                  Mehr erfahren →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Zur Person */}
      <section className="py-12 sm:py-16 md:py-20 bg-card">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-14">
            <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full overflow-hidden relative ring-4 ring-primary-light shrink-0">
              <Image
                src="/lukas-herbig.png"
                alt="Lukas Herbig — Psychologe"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="text-center md:text-left">
              <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-2 sm:mb-3">
                Zur Person
              </p>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4">
                Lukas Herbig, Psychologe M.&thinsp;Sc.
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
                <p>
                  Neuropsychologe in einer Klinik für neurologische
                  Frührehabilitation. In Weiterbildung zum Klinischen
                  Neuropsychologen (GNP). Zertifizierte Fachkraft für psychische
                  Gefährdungsbeurteilung (IHK).
                </p>
                <p>
                  Ich arbeite als Neuropsychologe in der neurologischen
                  Frührehabilitation und berate zu psychologischen Themen aus
                  der täglichen klinischen Praxis. Mir ist wichtig, Fachliches
                  verständlich zu erklären und so aufzubereiten, dass es im
                  Alltag wirklich umsetzbar ist.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center min-h-11 text-secondary font-medium mt-5 hover:text-secondary/80 transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 rounded"
              >
                Mehr erfahren
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
            Lassen Sie uns sprechen.
          </h2>
          <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8">
            20 Minuten, telefonisch oder online – kostenlos und unverbindlich.
            Wir klären gemeinsam, welches Angebot zu Ihrer Situation passt.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center min-h-11 w-full sm:w-auto px-8 py-3.5 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              Erstgespräch vereinbaren
            </Link>
            <a
              href="mailto:kontakt@herbig-beratung.de"
              className="inline-flex items-center justify-center min-h-11 gap-2 text-white/70 hover:text-white transition-colors text-sm py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              kontakt@herbig-beratung.de
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
