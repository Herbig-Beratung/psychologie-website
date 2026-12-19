import Link from "next/link";

export const metadata = {
  title: "Neuropsychologische Fortbildung für Pflegeteams — Lukas Herbig",
  description:
    "Verhalten verstehen: Was im Gehirn passiert und was das für die Pflege bedeutet. Fortbildung zu Demenz, Delir und herausforderndem Verhalten.",
};

export default function NeuropsychologiePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-14 sm:py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6">
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            03 · Ihre Bewohner und Patienten
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-3 sm:mb-4">
            Verhalten verstehen — was im Gehirn passiert und was das für die
            Pflege bedeutet
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl leading-relaxed">
            Eine Inhouse-Fortbildung mit Schwerpunkt Altenhilfe oder Neurologie — damit Ihr
            Team sicherer mit kognitiv veränderten Menschen umgehen kann.
          </p>
        </div>
      </section>

      {/* Kurzprofil */}
      <section className="py-10 sm:py-14 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { label: "Format", value: "Inhouse-Fortbildung" },
              { label: "Dauer", value: "Tag oder Halbtag" },
              { label: "Gruppe", value: "bis 15 Personen" },
              { label: "Preis", value: "ab 700 €" },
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
            Preise zzgl. Umsatzsteuer und ggf. Anfahrt. Schwerpunkt wählbar:
            Altenhilfe oder Neurologie.
          </p>
        </div>
      </section>

      {/* Darum geht es */}
      <section className="py-10 sm:py-14 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-5 sm:mb-6">
            Darum geht es
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
            <p>
              Wenn Bewohner schlagen, rufen, weglaufen oder jede Hilfe ablehnen,
              ist das für Pflegeteams extrem belastend. Hinter diesem Verhalten
              stecken oft neurologische Ursachen — Demenz, Delir, Depression oder
              andere kognitive Veränderungen.
            </p>
            <p>
              Wer versteht, was im Gehirn passiert, kann anders reagieren: ruhiger,
              sicherer, vorausschauender. Diese Fortbildung verbindet
              neuropsychologisches Wissen mit konkretem Pflegealltag.
            </p>
          </div>
        </div>
      </section>

      {/* Inhalte */}
      <section className="py-10 sm:py-14 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-6 sm:mb-8">
            Inhalte
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                title: "Erkennen und einordnen",
                desc: "Kognitive Einschränkungen erkennen — Was kann der Mensch noch, was nicht mehr? Worauf muss die Pflege achten?",
              },
              {
                title: "Unterscheiden",
                desc: "Demenz, Delir und Depression zeigen sich ähnlich, brauchen aber unterschiedliche Reaktionen. Praxisnahe Unterscheidungshilfen.",
              },
              {
                title: "Verhalten verstehen",
                desc: "Herausforderndes Verhalten aus neuropsychologischer Sicht: Was steckt dahinter? Wie reagiere ich sinnvoll?",
              },
            ].map((block, i) => (
              <div key={i} className="p-5 sm:p-6 rounded-xl bg-card border border-border">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center mb-3">
                  <span className="text-sm font-bold text-secondary">{i + 1}</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
                  {block.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{block.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schwerpunkte */}
      <section className="py-10 sm:py-14 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-5 sm:mb-6">
            Zwei Schwerpunkte wählbar
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-5 sm:p-6 rounded-xl bg-background border border-border">
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
                Schwerpunkt Altenhilfe
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Fokus auf Demenz und die typischen Herausforderungen in
                Pflegeheimen und ambulanten Diensten: Weglauftendenz,
                Nahrungsverweigerung, nächtliche Unruhe, Aggression.
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-xl bg-background border border-border">
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
                Schwerpunkt Neurologie
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Fokus auf erworbene Hirnschädigungen (Schlaganfall, SHT,
                Hypoxie) und ihre Auswirkungen auf Verhalten, Antrieb,
                Krankheitseinsicht und Kooperation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Für wen */}
      <section className="py-10 sm:py-14 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-5 sm:mb-6">
            Für wen ist die Fortbildung geeignet?
          </h2>
          <ul className="space-y-3 text-sm sm:text-base text-muted">
            {[
              "Pflegeteams in Alten- und Pflegeheimen",
              "Teams in der neurologischen Rehabilitation und Frührehabilitation",
              "Ambulante Pflegedienste mit kognitiv veränderten Klienten",
              "Betreuungskräfte und Alltagsbegleiter",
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
            Passend für Ihre Einrichtung?
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto">
            In einem kurzen Erstgespräch klären wir, welcher Schwerpunkt zu Ihrem
            Team passt und wie die Fortbildung am besten in Ihren Alltag
            integriert werden kann.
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
