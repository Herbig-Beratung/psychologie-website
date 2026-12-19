import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Über mich — Psychologe Lukas Herbig, Berlin",
  description:
    "Psychologe Lukas Herbig (M.Sc.) — Neuropsychologe, zertifizierte Fachkraft für psychische Gefährdungsbeurteilung (IHK). Fortbildung und Beratung für Pflegeeinrichtungen in Berlin.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-8 sm:py-10 md:py-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            Über mich
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Lukas Herbig
          </h1>
          <p className="text-white/70 text-sm sm:text-base mt-1">
            M.&thinsp;Sc. Klinische Psychologie
          </p>
          <p className="text-white/70 text-sm sm:text-base">
            Fachkraft für psychische Gefährdungsbeurteilung (IHK)
          </p>
        </div>
      </section>

      {/* Portrait + Intro */}
      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div className="flex justify-center md:sticky md:top-24 md:self-start">
              <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden relative ring-4 ring-primary-light">
                <Image
                  src="/lukas-herbig.png"
                  alt="Lukas Herbig — Psychologe"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3 md:mb-4">
                  Psychologe M.&thinsp;Sc.
                </h2>
                <p className="text-secondary font-medium text-sm mb-6">
                  Neuropsychologe · Fortbildung &amp; Beratung für
                  Pflegeeinrichtungen
                </p>
                <div className="space-y-4 text-muted leading-relaxed">
                  <p>
                    Ich arbeite als Neuropsychologe in der neurologischen
                    Frührehabilitation — dort, wo Pflegeteams täglich mit
                    schwer betroffenen Patienten arbeiten. Aus dieser
                    Zusammenarbeit weiß ich, was Pflegekräfte leisten und
                    welche Belastungen dabei entstehen.
                  </p>
                  <p>
                    Meine Angebote für Pflegeeinrichtungen entwickle ich
                    direkt aus dieser Praxis: Fortbildungen zu psychischer
                    Belastung und neuropsychologischem Hintergrundwissen sowie
                    die Begleitung bei der psychischen Gefährdungsbeurteilung
                    nach §5 ArbSchG.
                  </p>
                  <p>
                    Mir ist wichtig, auf Augenhöhe zu arbeiten — nicht als
                    externer Berater, der von oben Tipps gibt, sondern als
                    jemand, der den Pflegealltag aus eigener Anschauung kennt.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Qualifikationen
                </h3>
                <ul className="space-y-3">
                  {[
                    "Master of Science in Psychologie — Schwerpunkt Klinische Psychologie & Psychotherapie",
                    "Neuropsychologe in der neurologischen Frührehabilitation",
                    "In Weiterbildung zum Klinischen Neuropsychologen (GNP)",
                    "Zertifizierte Fachkraft für psychische Gefährdungsbeurteilung (IHK)",
                    "Erfahrung in der beruflichen Eignungsdiagnostik",
                    "Fortlaufende Weiterbildungen in evidenzbasierten Verfahren",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-secondary mt-0.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Mein Arbeitsansatz
                </h3>
                <div className="space-y-4 text-muted leading-relaxed">
                  <p>
                    Meine Fortbildungen verbinden neuropsychologisches
                    Fachwissen mit dem konkreten Pflegealltag. Es geht nicht um
                    abstrakte Theorie, sondern um Verständnis, das im nächsten
                    Dienst hilft.
                  </p>
                  <p>
                    Bei der Gefährdungsbeurteilung setze ich auf Beteiligung
                    statt Checklisten: Maßnahmen, die mit dem Team entwickelt
                    werden, haben eine bessere Chance, tatsächlich umgesetzt zu
                    werden.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 md:py-16 bg-card border-t border-border">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3 md:mb-4">
            Haben Sie Fragen?
          </h2>
          <p className="text-muted text-sm md:text-base mb-6 md:mb-8">
            Ich freue mich darauf, von Ihnen zu hören. Vereinbaren Sie ein
            kostenloses Erstgespräch.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200"
          >
            Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </>
  );
}
