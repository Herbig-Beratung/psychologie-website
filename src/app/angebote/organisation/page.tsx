import Link from "next/link";

export const metadata = {
  title: "Gefährdungsbeurteilung psychischer Belastung — Lukas Herbig",
  description:
    "Psychische Gefährdungsbeurteilung nach §5 ArbSchG für Pflegeeinrichtungen in Berlin. Anonyme Befragung, Maßnahmen, prüffähige Dokumentation.",
};

export default function OrganisationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-14 sm:py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6">
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            02 · Ihre Organisation
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-3 sm:mb-4">
            Gefährdungsbeurteilung psychischer Belastung — für
            Pflegeeinrichtungen
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl leading-relaxed">
            Ich begleite Sie von der Erhebung über die Maßnahmenplanung bis
            zur prüffähigen Dokumentation — praxisnah und auf Pflege
            zugeschnitten.
          </p>
        </div>
      </section>

      {/* Kurzprofil */}
      <section className="py-10 sm:py-14 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { label: "Format", value: "Begleitung nach §5 ArbSchG" },
              { label: "Dauer", value: "ca. 2–3 Monate" },
              { label: "Umfang", value: "bis 50 Mitarbeitende" },
              { label: "Preis", value: "ab 2.500 €" },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-xl bg-card border border-border">
                <p className="text-xs text-muted uppercase tracking-wide mb-1">
                  {item.label}
                </p>
                <p className="text-sm sm:text-base font-semibold text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted mt-3 text-center">
            Preise zzgl. Umsatzsteuer. Größere Einrichtungen auf Anfrage.
          </p>
        </div>
      </section>

      {/* Hintergrund */}
      <section className="py-10 sm:py-14 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-5 sm:mb-6">
            Warum psychische Gefährdungsbeurteilung?
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
            <p>
              Seit 2013 verpflichtet das Arbeitsschutzgesetz (§5 ArbSchG) jeden
              Arbeitgeber, auch psychische Belastungen am Arbeitsplatz zu
              beurteilen. In der Praxis fehlt vielen Pflegeeinrichtungen das
              Know-how oder die Zeit, das umzusetzen.
            </p>
            <p>
              Ich bringe beides mit: die psychologische Fachkenntnis und die
              Erfahrung aus der Zusammenarbeit mit Pflegeteams. So entsteht keine
              Papiertiger-Dokumentation, sondern ein Prozess, der wirklich etwas
              verändert.
            </p>
          </div>
        </div>
      </section>

      {/* Ablauf */}
      <section className="py-10 sm:py-14 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-6 sm:mb-8">
            So läuft es ab
          </h2>
          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "Erhebung",
                desc: "Anonyme Befragung auf Basis des BGW-Verfahrens oder moderierte Analyse-Workshops mit Ihrem Team — je nachdem, was besser passt.",
              },
              {
                step: "2",
                title: "Auswertung & Maßnahmen",
                desc: "Gemeinsam mit Leitung und Team entwickeln wir konkrete Maßnahmen, die zu Ihrer Einrichtung passen und umsetzbar sind.",
              },
              {
                step: "3",
                title: "Dokumentation",
                desc: "Sie erhalten eine prüffähige Dokumentation, die den gesetzlichen Anforderungen genügt — klar strukturiert und nachvollziehbar.",
              },
              {
                step: "4",
                title: "Nachbesprechung",
                desc: "Ich stehe für Rückfragen und eine Nachbesprechung zur Verfügung, damit die Maßnahmen tatsächlich in den Alltag übergehen.",
              },
            ].map((block) => (
              <div key={block.step} className="flex gap-4 sm:gap-6">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-secondary">
                    {block.step}
                  </span>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1">
                    {block.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {block.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Was Sie bekommen */}
      <section className="py-10 sm:py-14 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-5 sm:mb-6">
            Was Sie bekommen
          </h2>
          <ul className="space-y-3 text-sm sm:text-base text-muted">
            {[
              "Anonyme Befragung oder moderierte Analyse-Workshops",
              "Maßnahmenplan — gemeinsam mit Team und Leitung erarbeitet",
              "Prüffähige Dokumentation gemäß §5 ArbSchG",
              "Nachbesprechung zur Umsetzung",
              "Zertifizierte Durchführung (Fachkraft psychische Gefährdungsbeurteilung, IHK)",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            Lassen Sie uns starten
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto">
            In einem kurzen Erstgespräch klären wir Umfang, Zeitrahmen und das
            passende Vorgehen für Ihre Einrichtung.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm sm:text-base"
            >
              Erstgespräch vereinbaren
            </Link>
            <a
              href="tel:03098596064"
              className="inline-flex items-center justify-center gap-2 text-white/70 hover:text-white transition-colors text-sm py-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              030 98596064
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
