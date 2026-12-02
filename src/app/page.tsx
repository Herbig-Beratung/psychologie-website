import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-12 sm:py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:gap-6 lg:gap-10">
            {/* Text */}
            <div className="md:w-[55%] lg:w-[52%] shrink-0">
              <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
                Fortbildung &amp; Beratung für Pflegeeinrichtungen in Berlin
              </p>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-3 sm:mb-4">
                Psychisch gesunde Pflegeteams.{" "}
                <br className="hidden sm:block" />
                Mehr Sicherheit im Pflegealltag.
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl leading-relaxed mb-8 sm:mb-10">
                Drei aufeinander abgestimmte Angebote — für Ihr Team, Ihre
                Organisation und die Menschen, die Sie pflegen. Entwickelt aus der
                täglichen Zusammenarbeit mit Pflegeteams in der Klinik.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 sm:py-3 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm"
                >
                  Kostenloses Vorgespräch vereinbaren
                </Link>
                <a
                  href="tel:03098596064"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 text-white/70 hover:text-white transition-colors text-sm py-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  030 98596064
                </a>
              </div>
            </div>

            {/* Bild */}
            <div className="mt-10 md:mt-0 flex justify-center md:justify-center flex-1">
              <Image
                src="/about-brain.png"
                alt="MRT-Aufnahmen des Gehirns — Neuropsychologie"
                width={840}
                height={840}
                className="w-48 sm:w-52 md:w-[340px] lg:w-[400px] h-auto drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Kennzahl */}
      <section className="py-8 sm:py-10 bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 text-center">
          <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">
            27,8 Krankheitstage
          </p>
          <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
            hatten Pflegekräfte 2025 im Durchschnitt — rund 10 Tage mehr als
            Beschäftigte aller Berufe. Psychische Erkrankungen zählen zu den
            häufigsten Ursachen.
          </p>
          <p className="text-xs text-muted/60 mt-2">
            Quelle: Techniker Krankenkasse, Fehlzeiten-Auswertung 2025 (Mai 2026)
          </p>
        </div>
      </section>

      {/* Drei Angebote */}
      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-2 sm:mb-3">
              Angebote
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Drei Bausteine für Ihre Einrichtung
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* 01 Ihr Team */}
            <Link
              href="/angebote#team"
              className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300 group flex flex-col"
            >
              <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-3">
                01 · Ihr Team
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                Belastendes gut verarbeiten — psychisch stark bleiben im Pflegealltag
              </h3>
              <p className="text-xs text-muted mb-4">
                Inhouse-Fortbildung · Tag oder Halbtag · bis 15 Personen
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Belastung verstehen und Frühwarnzeichen erkennen",
                  "Nach Aggression, Sterben oder Konflikten Abstand gewinnen",
                  "Sich im Team gegenseitig stützen",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted">
                    <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                <span className="text-lg font-bold text-foreground">ab 700 €</span>
                <span className="inline-flex items-center text-secondary text-sm font-medium group-hover:translate-x-1 transition-transform">
                  Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>

            {/* 02 Ihre Organisation */}
            <Link
              href="/angebote#organisation"
              className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300 group flex flex-col"
            >
              <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-3">
                02 · Ihre Organisation
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                Gefährdungsbeurteilung psychischer Belastung — für Pflegeeinrichtungen
              </h3>
              <p className="text-xs text-muted mb-4">
                Projekt · ca. 2–3 Monate · bis 50 Mitarbeitende
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Anonyme BGW-Befragung oder Analyse-Workshops",
                  "Maßnahmen gemeinsam mit Team und Leitung",
                  "Prüffähige Dokumentation",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted">
                    <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                <span className="text-lg font-bold text-foreground">ab 2.500 €</span>
                <span className="inline-flex items-center text-secondary text-sm font-medium group-hover:translate-x-1 transition-transform">
                  Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>

            {/* 03 Ihre Bewohner und Patienten */}
            <Link
              href="/angebote#neuropsychologie"
              className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300 group flex flex-col"
            >
              <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-3">
                03 · Ihre Bewohner und Patienten
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                Verhalten verstehen — was im Gehirn passiert und was das für die Pflege bedeutet
              </h3>
              <p className="text-xs text-muted mb-4">
                Inhouse-Fortbildung · Tag oder Halbtag · bis 15 Personen
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Kognitive Einschränkungen erkennen und einordnen",
                  "Demenz, Delir und Depression unterscheiden",
                  "Herausforderndes Verhalten verstehen",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted">
                    <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                <span className="text-lg font-bold text-foreground">ab 700 €</span>
                <span className="inline-flex items-center text-secondary text-sm font-medium group-hover:translate-x-1 transition-transform">
                  Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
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
                  Neuropsychologe in der neurologischen Frührehabilitation, in
                  Weiterbildung zum Klinischen Neuropsychologen (GNP),
                  zertifizierte Fachkraft für psychische Gefährdungsbeurteilung (IHK).
                </p>
                <p>
                  Meine Angebote für Pflegeeinrichtungen entwickle ich aus der
                  täglichen Zusammenarbeit mit Pflegeteams in der Klinik. Ich weiß,
                  was Pflegekräfte leisten — und welche Belastungen dabei entstehen.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center text-secondary font-medium mt-5 hover:text-secondary/80 transition-colors duration-200 group"
              >
                Mehr erfahren
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            Kostenloses Vorgespräch
          </h2>
          <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8">
            20 Minuten, telefonisch oder online. Ich höre mir Ihre Situation an
            und sage Ihnen ehrlich, ob und wie ich helfen kann.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 text-sm text-white/60 mb-6 sm:mb-8 max-w-lg mx-auto">
            {[
              "Unverbindlich und kostenlos",
              "Telefonisch oder per Video",
              "Innerhalb von 48 Stunden",
            ].map((item, i) => (
              <span key={i} className="flex items-center justify-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-secondary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm sm:text-base"
            >
              Vorgespräch vereinbaren
            </Link>
            <a
              href="mailto:kontakt@herbig-beratung.de"
              className="inline-flex items-center justify-center gap-2 text-white/70 hover:text-white transition-colors text-sm py-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
