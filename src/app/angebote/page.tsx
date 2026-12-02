import Link from "next/link";

export const metadata = {
  title: "Mein Angebot — Lukas Herbig",
  description:
    "Drei Angebote für Pflegeeinrichtungen in Berlin: Fortbildung für Teams, psychische Gefährdungsbeurteilung und neuropsychologisches Wissen für den Pflegealltag.",
};

export default function AngebotePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-14 sm:py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            Angebote
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white leading-tight mb-3 sm:mb-4">
            Mein Angebot für Pflegeeinrichtungen
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl leading-relaxed">
            Drei aufeinander abgestimmte Bausteine — für Ihr Team, Ihre
            Organisation und die Menschen, die Sie pflegen. Alle Preise zzgl.
            Umsatzsteuer.
          </p>
        </div>
      </section>

      {/* 01 Ihr Team */}
      <section id="team" className="py-12 sm:py-16 md:py-20 bg-background scroll-mt-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            01 · Ihr Team
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4">
            Belastendes gut verarbeiten — psychisch stark bleiben im Pflegealltag
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Format", value: "Inhouse-Fortbildung" },
              { label: "Dauer", value: "Tag oder Halbtag" },
              { label: "Gruppe", value: "bis 15 Personen" },
              { label: "Preis", value: "ab 700 €" },
            ].map((item, i) => (
              <div key={i} className="p-3 sm:p-4 rounded-xl bg-card border border-border text-center">
                <p className="text-xs text-muted uppercase tracking-wide mb-1">{item.label}</p>
                <p className="text-sm sm:text-base font-semibold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>

          <p className="text-sm sm:text-base text-muted leading-relaxed mb-5">
            Pflegekräfte erleben täglich Situationen, die psychisch belasten:
            Aggression, Sterbebegleitung, Konflikte, Zeitdruck. In dieser
            Fortbildung lernt Ihr Team, Belastung früh zu erkennen, sich nach
            schwierigen Situationen gezielt zu regulieren und sich gegenseitig
            im Alltag zu stützen.
          </p>

          <ul className="space-y-2">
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
        </div>
      </section>

      {/* Trennlinie */}
      <div className="max-w-5xl mx-auto px-5 sm:px-6"><hr className="border-border" /></div>

      {/* 02 Ihre Organisation */}
      <section id="organisation" className="py-12 sm:py-16 md:py-20 bg-background scroll-mt-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            02 · Ihre Organisation
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4">
            Gefährdungsbeurteilung psychischer Belastung
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Format", value: "Begleitung nach §5 ArbSchG" },
              { label: "Dauer", value: "ca. 2–3 Monate" },
              { label: "Umfang", value: "bis 50 Mitarbeitende" },
              { label: "Preis", value: "ab 2.500 €" },
            ].map((item, i) => (
              <div key={i} className="p-3 sm:p-4 rounded-xl bg-card border border-border text-center">
                <p className="text-xs text-muted uppercase tracking-wide mb-1">{item.label}</p>
                <p className="text-sm sm:text-base font-semibold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>

          <p className="text-sm sm:text-base text-muted leading-relaxed mb-5">
            Seit 2013 verpflichtet das Arbeitsschutzgesetz jeden Arbeitgeber,
            auch psychische Belastungen zu beurteilen. Ich begleite Sie von der
            Erhebung über die Maßnahmenplanung bis zur prüffähigen
            Dokumentation — praxisnah und auf Pflege zugeschnitten.
          </p>

          <div className="space-y-4">
            {[
              { step: "1", title: "Erhebung", desc: "Anonyme BGW-Befragung oder moderierte Analyse-Workshops — je nachdem, was besser passt." },
              { step: "2", title: "Auswertung & Maßnahmen", desc: "Konkrete Maßnahmen, gemeinsam mit Team und Leitung entwickelt." },
              { step: "3", title: "Dokumentation", desc: "Prüffähige Dokumentation, die den gesetzlichen Anforderungen genügt." },
              { step: "4", title: "Nachbesprechung", desc: "Rückfragen klären und sicherstellen, dass die Maßnahmen im Alltag ankommen." },
            ].map((block) => (
              <div key={block.step} className="flex gap-3 sm:gap-4">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-secondary">{block.step}</span>
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-foreground">{block.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{block.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trennlinie */}
      <div className="max-w-5xl mx-auto px-5 sm:px-6"><hr className="border-border" /></div>

      {/* 03 Neuropsychologie */}
      <section id="neuropsychologie" className="py-12 sm:py-16 md:py-20 bg-background scroll-mt-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            03 · Ihre Bewohner und Patienten
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4">
            Verhalten verstehen — was im Gehirn passiert und was das für die Pflege bedeutet
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Format", value: "Inhouse-Fortbildung" },
              { label: "Dauer", value: "Tag oder Halbtag" },
              { label: "Gruppe", value: "bis 15 Personen" },
              { label: "Preis", value: "ab 700 €" },
            ].map((item, i) => (
              <div key={i} className="p-3 sm:p-4 rounded-xl bg-card border border-border text-center">
                <p className="text-xs text-muted uppercase tracking-wide mb-1">{item.label}</p>
                <p className="text-sm sm:text-base font-semibold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>

          <p className="text-sm sm:text-base text-muted leading-relaxed mb-5">
            Wenn Bewohner schlagen, rufen oder jede Hilfe ablehnen, stecken oft
            neurologische Ursachen dahinter. Wer versteht, was im Gehirn
            passiert, kann ruhiger, sicherer und vorausschauender reagieren.
            Diese Fortbildung verbindet neuropsychologisches Wissen mit
            konkretem Pflegealltag.
          </p>

          <ul className="space-y-2 mb-6">
            {[
              "Kognitive Einschränkungen erkennen und einordnen",
              "Demenz, Delir und Depression unterscheiden",
              "Herausforderndes Verhalten verstehen und einordnen",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted">
                <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 sm:p-5 rounded-xl bg-card border border-border">
              <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1">
                Schwerpunkt Altenhilfe
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Fokus auf Demenz: Weglauftendenz, Nahrungsverweigerung,
                nächtliche Unruhe, Aggression.
              </p>
            </div>
            <div className="p-4 sm:p-5 rounded-xl bg-card border border-border">
              <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1">
                Schwerpunkt Neurologie
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Fokus auf erworbene Hirnschädigungen (Schlaganfall, SHT,
                Hypoxie) und ihre Auswirkungen auf Verhalten und Kooperation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            Kostenloses Vorgespräch
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto">
            20 Minuten, telefonisch oder online. Ich höre mir Ihre Situation an
            und sage Ihnen ehrlich, ob und wie ich helfen kann — unverbindlich.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm sm:text-base"
            >
              Vorgespräch vereinbaren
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
