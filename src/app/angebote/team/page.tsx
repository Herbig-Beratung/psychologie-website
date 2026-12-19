import Link from "next/link";

export const metadata = {
  title: "Fortbildung für Pflegeteams — Lukas Herbig",
  description:
    "Inhouse-Fortbildung: Belastendes gut verarbeiten und psychisch stark bleiben im Pflegealltag. Für Teams in Berliner Pflegeeinrichtungen.",
};

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-14 sm:py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6">
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            01 · Ihr Team
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-3 sm:mb-4">
            Belastendes gut verarbeiten — psychisch stark bleiben im
            Pflegealltag
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl leading-relaxed">
            Eine Inhouse-Fortbildung für Pflegeteams, die täglich mit
            Belastung umgehen — und lernen wollen, das gut zu tun.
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
            Preise zzgl. Umsatzsteuer und ggf. Anfahrt.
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
              Pflegekräfte erleben täglich Situationen, die psychisch belasten:
              Aggression von Bewohnern, Sterbebegleitung, Konflikte im Team,
              Zeitdruck. Viele kommen lange damit zurecht — bis irgendwann die
              Kraft nachlässt.
            </p>
            <p>
              In dieser Fortbildung lernt Ihr Team, Belastung früh zu erkennen,
              sich nach schwierigen Situationen gezielt zu regulieren und sich
              gegenseitig im Alltag zu stützen.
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
                title: "Belastung verstehen",
                desc: "Was passiert im Körper und Kopf bei anhaltendem Stress? Frühwarnzeichen erkennen, bevor es zu viel wird.",
              },
              {
                title: "Situationen verarbeiten",
                desc: "Nach Aggression, Sterben oder Konflikten bewusst Abstand gewinnen — mit Techniken, die in den Pflegealltag passen.",
              },
              {
                title: "Einander stützen",
                desc: "Wie Teams sich gegenseitig auffangen können, ohne selbst auszubrennen. Konkrete Haltungen und Routinen.",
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

      {/* Für wen */}
      <section className="py-10 sm:py-14 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-5 sm:mb-6">
            Für wen ist die Fortbildung geeignet?
          </h2>
          <ul className="space-y-3 text-sm sm:text-base text-muted">
            {[
              "Pflegeteams in stationären und ambulanten Einrichtungen",
              "Teams, die regelmäßig mit herausfordernden Situationen umgehen",
              "Einrichtungen, die Prävention statt Reparatur wollen",
              "Leitungskräfte, die ihr Team stärken möchten",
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
            Passend für Ihr Team?
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto">
            In einem kurzen Erstgespräch klären wir, was Ihr Team braucht und
            wie die Fortbildung am besten zu Ihrer Einrichtung passt.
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
