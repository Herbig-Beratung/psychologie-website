import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Neuropsychologische Themen — Fortbildung für Pflegeeinrichtungen",
  description:
    "Seminare, Fallbesprechung und Gefährdungsbeurteilung für Pflegeeinrichtungen in Berlin. Verhalten verstehen, Teams entlasten, Organisation stärken. Neuropsychologie Pflege Berlin, Demenz, Delir, psychische Belastung.",
  keywords: [
    "Neuropsychologie Pflege Berlin",
    "Fortbildung Pflegeeinrichtungen Berlin",
    "Demenz Fortbildung Pflegeteam",
    "Delir Fortbildung Pflege",
    "Psychische Gefährdungsbeurteilung Pflege",
    "Fallbesprechung Pflege",
    "Herausforderndes Verhalten Pflege",
    "Psychische Belastung Pflegekräfte",
  ],
};

function PriceTable({ rows }: { rows: { label: string; detail: string; price: string }[] }) {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      {rows.map((row, i) => (
        <div
          key={i}
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 px-4 sm:px-5 py-3 ${
            i % 2 === 0 ? "bg-card" : "bg-background"
          }`}
        >
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">{row.label}</p>
            <p className="text-xs text-muted">{row.detail}</p>
          </div>
          <p className="text-sm font-bold text-foreground sm:text-right shrink-0">
            {row.price}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function AngebotePage() {
  return (
    <>
      {/* Hero — bisheriger Startseiten-Hero */}
      <section className="relative py-12 sm:py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:gap-6 lg:gap-10">
            <div className="md:w-[55%] lg:w-[52%] shrink-0">
              <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
                Neuropsychologie für Pflege und Betreuung · Berlin
              </p>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-3 sm:mb-4">
                Verhalten verstehen.{" "}
                <br className="hidden sm:block" />
                Teams entlasten.
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl leading-relaxed mb-4">
                Viele Situationen, die im Pflegealltag als „schwierig" erlebt
                werden, haben ihre Ursache im Gehirn. Als Neuropsychologe aus
                der neurologischen Frührehabilitation zeige ich Ihrem Team, was
                dahintersteckt — und wie Pflege, Kommunikation und das Team
                selbst damit gut umgehen.
              </p>
              <p className="text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed mb-8 sm:mb-10">
                Praxisnah, auf Ihre Einrichtung zugeschnitten und bei Ihnen vor Ort.
                Alle Preise [AUSFÜLLEN: zzgl. gesetzlicher Umsatzsteuer / Gemäß §19
                UStG wird keine Umsatzsteuer berechnet].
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
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  030 98596064
                </a>
              </div>
            </div>

            <div className="hidden md:flex mt-0 justify-center flex-1">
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

      {/* Kennzahlen */}
      <section className="py-8 sm:py-10 bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1">
                69 %
              </p>
              <p className="text-sm text-muted leading-relaxed">
                der Pflegeheimbewohner leben mit einer Demenz.³
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1">
                80 %
              </p>
              <p className="text-sm text-muted leading-relaxed">
                der Pflegekräfte haben in zwölf Monaten Gewalt am Arbeitsplatz
                erlebt² — oft steckt Überforderung, Schmerz oder ein Delir
                dahinter.
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1">
                27,8
              </p>
              <p className="text-sm text-muted leading-relaxed">
                Krankheitstage hatten Pflegekräfte 2025 im Schnitt — rund 10
                mehr als der Durchschnitt aller Berufe.¹
              </p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-border text-[10px] sm:text-xs text-muted/60 space-y-0.5">
            <p>¹ Techniker Krankenkasse, Fehlzeiten-Auswertung 2025 (Mai 2026)</p>
            <p>² BGW-Befragung zu Gewalt in der Pflege, zitiert nach Forum Verlag</p>
            <p>³ Thieme: Demenz und ärztliche Versorgung bei Pflegeheimbewohnern</p>
          </div>
        </div>
      </section>

      {/* Vier Angebote */}
      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-2 sm:mb-3">
              Angebote
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Die Angebote im Überblick
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            <Link
              href="#bewohner"
              className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300 group flex flex-col"
            >
              <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-3">
                01 · Ihre Bewohner und Patienten
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                Verhalten verstehen — was im Gehirn passiert und was das für die Pflege bedeutet
              </h3>
              <p className="text-xs text-muted mb-4">
                Seminar · Variante Demenz &amp; Delir oder Nach der Hirnschädigung · inhouse
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Kognitive Einschränkungen erkennen und einordnen",
                  "Demenz, Delir und Depression unterscheiden",
                  "Herausforderndes Verhalten verstehen",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted">
                    <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>

            <Link
              href="#team"
              className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300 group flex flex-col"
            >
              <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-3">
                02 · Ihr Team
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                Belastendes gut verarbeiten — psychisch stark bleiben im Pflegealltag
              </h3>
              <p className="text-xs text-muted mb-4">
                Seminar · Tag oder Halbtag · inhouse
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Belastung und Frühwarnzeichen erkennen",
                  "Nach Aggression, Sterben oder Konflikten verarbeiten",
                  "Sich im Team gegenseitig stützen",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted">
                    <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>

            <Link
              href="#einstieg"
              className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300 group flex flex-col"
            >
              <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-3">
                03 · Einstieg und Begleitung
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                Impulsvortrag &amp; Fallbesprechung — kurz reinschnuppern oder regelmäßig gemeinsam hinschauen
              </h3>
              <p className="text-xs text-muted mb-4">
                60–90 Minuten · einmalig oder monatlich · vor Ort oder online
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Impulsvortrag in Ihrer Teambesprechung",
                  "Neuropsychologische Fallbesprechung",
                  "Einmalig oder als monatliches Abo",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted">
                    <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                <span className="text-lg font-bold text-foreground">ab 220 €</span>
                <span className="inline-flex items-center text-secondary text-sm font-medium group-hover:translate-x-1 transition-transform">
                  Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>

            <Link
              href="#organisation"
              className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300 group flex flex-col"
            >
              <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-3">
                04 · Ihre Organisation
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                Gefährdungsbeurteilung psychischer Belastung — vom Check bis zum Maßnahmenplan
              </h3>
              <p className="text-xs text-muted mb-4">
                GBU-Check · ca. 1 Tag | Projekt · ca. 2–3 Monate
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "GBU-Check: Wo stehen Sie?",
                  "Komplettbegleitung bis zum Maßnahmenplan",
                  "Prüffähige Dokumentation nach §5 ArbSchG",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted">
                    <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                <span className="text-lg font-bold text-foreground">ab 750 €</span>
                <span className="inline-flex items-center text-secondary text-sm font-medium group-hover:translate-x-1 transition-transform">
                  Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 01 IHRE BEWOHNER UND PATIENTEN */}
      {/* ================================================================ */}
      <section id="bewohner" className="py-12 sm:py-16 md:py-20 bg-background scroll-mt-20">
        <span id="neuropsychologie" className="sr-only">Neuropsychologische Themen</span>
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            01 · Ihre Bewohner und Patienten
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-2">
            Verhalten verstehen
          </h2>
          <p className="text-base sm:text-lg text-muted mb-6">
            was im Gehirn passiert und was das für die Pflege bedeutet
          </p>

          <p className="text-sm sm:text-base text-muted leading-relaxed mb-8">
            Viele Situationen, die als „schwierig" erlebt werden, haben ihre
            Ursache in kognitiven Einschränkungen. Die Fortbildung zeigt aus
            neuropsychologischer Sicht, warum Menschen sich so verhalten — und
            wie Pflege und Kommunikation darauf eingehen können. Sie wählen die
            Variante, die zu Ihren Bewohnern passt.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[
              { label: "Zielgruppe", value: "Pflege- und Betreuungskräfte, Leitungen, Therapeuten" },
              { label: "Format", value: "Tag (8 UE) oder Halbtag (4 UE)" },
              { label: "Ort", value: "inhouse" },
              { label: "Gruppe", value: "bis 15 Personen" },
            ].map((item, i) => (
              <div key={i} className="p-3 sm:p-4 rounded-xl bg-card border border-border">
                <p className="text-xs text-muted uppercase tracking-wide mb-1">{item.label}</p>
                <p className="text-xs sm:text-sm font-medium text-foreground">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Variante A */}
          <div className="mb-8 p-5 sm:p-6 rounded-xl bg-card border border-border">
            <h3 className="text-base sm:text-lg font-bold text-foreground mb-1">
              Variante A · Demenz &amp; Delir
            </h3>
            <p className="text-xs text-muted mb-4">
              Für Pflegeheime, Tagespflege und ambulante Dienste der Altenhilfe
            </p>
            <div className="space-y-4">
              {[
                {
                  title: "Baustein 1 — Kognition verstehen",
                  items: ["Aufmerksamkeit, Gedächtnis, Orientierung", "Einschränkungen im Pflegealltag", "Warum jemand \u201Eunkooperativ\u201C wirkt"],
                },
                {
                  title: "Baustein 2 — Demenz, Delir oder Depression?",
                  items: ["Die drei \u201ED\u201C im Vergleich", "Das \u00FCbersehene ruhige Delir", "Vorbeugung im Alltag"],
                },
                {
                  title: "Baustein 3 — Herausforderndes Verhalten",
                  items: ["Ursachen strukturiert suchen", "Schmerzen als übersehene Ursache", "Angepasste Kommunikation", "Fallarbeit"],
                },
              ].map((block, i) => (
                <div key={i}>
                  <h4 className="text-sm font-semibold text-foreground mb-1.5">{block.title}</h4>
                  <ul className="space-y-1">
                    {block.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted">
                        <span className="text-secondary mt-1 shrink-0">·</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Variante B */}
          <div className="mb-8 p-5 sm:p-6 rounded-xl bg-card border border-border">
            <h3 className="text-base sm:text-lg font-bold text-foreground mb-1">
              Variante B · Nach der Hirnschädigung
            </h3>
            <p className="text-xs text-muted mb-4">
              Für Intensivpflege, Phase F, Junge Pflege und Eingliederungshilfe · auf Wunsch mit Schwerpunkt Huntington, MS oder Parkinson
            </p>
            <div className="space-y-4">
              {[
                {
                  title: "Baustein 1 — Was nach einer Hirnschädigung passiert",
                  items: ["Bewusstseinsstörungen und Wachkoma: Reaktionen wahrnehmen und deuten", "Aphasie, Neglect, Apraxie im Pflegealltag"],
                },
                {
                  title: "Baustein 2 — Verändertes Verhalten",
                  items: ["Antriebsminderung, Enthemmung, Reizbarkeit", "Fehlende Krankheitseinsicht", "Erschöpfung und Reizüberflutung"],
                },
                {
                  title: "Baustein 3 — Kommunikation und Umgang",
                  items: ["Verständigung bei Aphasie", "Struktur, Reize und Pausen gestalten", "Junge Bewohner: Verlust, Trauer, Wut", "Fallarbeit"],
                },
              ].map((block, i) => (
                <div key={i}>
                  <h4 className="text-sm font-semibold text-foreground mb-1.5">{block.title}</h4>
                  <ul className="space-y-1">
                    {block.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted">
                        <span className="text-secondary mt-1 shrink-0">·</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Nutzen */}
          <div className="mb-6 p-4 sm:p-5 rounded-xl bg-secondary/5 border border-secondary/15">
            <h4 className="text-sm font-semibold text-foreground mb-2">Nutzen</h4>
            <ul className="space-y-1.5 text-sm text-muted">
              {[
                "Weniger Eskalationen, weil Ursachen früher erkannt werden",
                "Ein entlastetes Team, das Verhalten weniger persönlich nimmt",
                "Mehr Sicherheit, weil ein Delir früher auffällt und ärztlich abgeklärt werden kann",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Preise */}
          <h4 className="text-sm font-semibold text-foreground mb-3">Formate und Preise</h4>
          <PriceTable
            rows={[
              { label: "Tagesseminar", detail: "8 UE, bis 15 Teilnehmende", price: "1.200 €" },
              { label: "Halbtag", detail: "4 UE, bis 15 Teilnehmende", price: "700 €" },
              { label: "Zwei Halbtage", detail: "2 × 4 UE am selben Tag, zwei Gruppen", price: "1.300 €" },
            ]}
          />
          <p className="text-xs text-muted mt-2">
            Mit Teilnahmebescheinigung für Ihren Fortbildungsnachweis. Keine
            medizinische Diagnostik, Medikation oder Deeskalationstechniken.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 sm:px-6"><hr className="border-border" /></div>

      {/* ================================================================ */}
      {/* 02 IHR TEAM */}
      {/* ================================================================ */}
      <section id="team" className="py-12 sm:py-16 md:py-20 bg-background scroll-mt-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            02 · Ihr Team
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-2">
            Belastendes gut verarbeiten
          </h2>
          <p className="text-base sm:text-lg text-muted mb-6">
            psychisch stark bleiben im Pflegealltag
          </p>

          <p className="text-sm sm:text-base text-muted leading-relaxed mb-4">
            Eine praxisnahe Inhouse-Fortbildung, die Pflegeteams hilft,
            emotional belastende Situationen gut zu verarbeiten und dabei
            psychisch gesund zu bleiben. Gute Arbeitsbedingungen bleiben die
            Grundlage — das Seminar setzt dort an, wo Mitarbeitende selbst
            etwas tun können.
          </p>
          <p className="text-sm text-muted/80 italic mb-8">
            Besonders wirksam in Kombination mit „Verhalten verstehen".
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[
              { label: "Zielgruppe", value: "Pflegefach- und Hilfskräfte, Betreuungskräfte, Leitungen" },
              { label: "Format", value: "Tag (8 UE) oder Halbtag (4 UE)" },
              { label: "Ort", value: "in Ihrer Einrichtung" },
              { label: "Gruppe", value: "bis 15 Personen" },
            ].map((item, i) => (
              <div key={i} className="p-3 sm:p-4 rounded-xl bg-card border border-border">
                <p className="text-xs text-muted uppercase tracking-wide mb-1">{item.label}</p>
                <p className="text-xs sm:text-sm font-medium text-foreground">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Bausteine */}
          <div className="mb-8 p-5 sm:p-6 rounded-xl bg-card border border-border">
            <h3 className="text-base sm:text-lg font-bold text-foreground mb-4">Inhalte</h3>
            <div className="space-y-4">
              {[
                {
                  title: "Baustein 1 — Verstehen",
                  items: ["Belastung und Beanspruchung", "Emotionale Arbeit", "Umgang mit dem eigenen Anspruch", "Frühwarnzeichen von Erschöpfung"],
                },
                {
                  title: "Baustein 2 — Verarbeiten",
                  items: ["Reaktionen nach Aggression, Sterben, Konflikten", "Kurze Methoden für den Dienst", "Abschalten nach dem Dienst"],
                },
                {
                  title: "Baustein 3 — Sich gegenseitig stützen",
                  items: ["Kollegiale Unterstützung", "Überlastung ansprechen", "Hilfsangebote kennen", "Persönlicher Transfer"],
                },
              ].map((block, i) => (
                <div key={i}>
                  <h4 className="text-sm font-semibold text-foreground mb-1.5">{block.title}</h4>
                  <ul className="space-y-1">
                    {block.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted">
                        <span className="text-secondary mt-1 shrink-0">·</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Nutzen */}
          <div className="mb-6 p-4 sm:p-5 rounded-xl bg-secondary/5 border border-secondary/15">
            <h4 className="text-sm font-semibold text-foreground mb-2">Nutzen für Ihre Einrichtung</h4>
            <ul className="space-y-1.5 text-sm text-muted">
              {[
                "Gesunde Mitarbeitende. Wer Belastendes verarbeiten kann, bleibt länger gesund und arbeitsfähig.",
                "Bindung. Ihr Team erlebt, dass seine psychische Gesundheit ernst genommen wird.",
                "Arbeitsschutz. Das Seminar kann als Maßnahme in Ihrer Gefährdungsbeurteilung dokumentiert werden.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Preise */}
          <h4 className="text-sm font-semibold text-foreground mb-3">Formate und Preise</h4>
          <PriceTable
            rows={[
              { label: "Tagesseminar", detail: "8 UE, bis 15 Teilnehmende", price: "1.200 €" },
              { label: "Halbtag", detail: "4 UE, bis 15 Teilnehmende", price: "700 €" },
              { label: "Zwei Halbtage", detail: "2 × 4 UE am selben Tag, zwei Gruppen", price: "1.300 €" },
            ]}
          />
          <p className="text-xs text-muted mt-2">
            Deeskalations- und Sicherheitstraining, Moderation von
            Teamkonflikten, Einzelberatung oder Therapie sind nicht Teil des
            Seminars.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 sm:px-6"><hr className="border-border" /></div>

      {/* ================================================================ */}
      {/* 03 EINSTIEG UND BEGLEITUNG */}
      {/* ================================================================ */}
      <section id="einstieg" className="py-12 sm:py-16 md:py-20 bg-background scroll-mt-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            03 · Einstieg und Begleitung
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-2">
            Impulsvortrag &amp; Fallbesprechung
          </h2>
          <p className="text-base sm:text-lg text-muted mb-8">
            kurz reinschnuppern oder regelmäßig gemeinsam hinschauen
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {/* Impulsvortrag */}
            <div className="p-5 sm:p-6 rounded-xl bg-card border border-border">
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                Impulsvortrag in Ihrer Teambesprechung
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                60–90 Minuten zu einem Thema — ideal, um mich und meine
                Arbeitsweise kennenzulernen, bevor Sie ein Seminar buchen. Zum
                Beispiel:
              </p>
              <ul className="space-y-1.5 text-sm text-muted mb-4">
                {[
                  "\u201EIst das noch Demenz \u2014 oder ein Delir?\u201C",
                  "\u201EWarum ist Herr M. so gereizt?\u201C \u2014 Verhalten nach einer Hirnsch\u00E4digung",
                  "Schmerzen erkennen, wenn jemand sie nicht sagen kann",
                  "Gut abschalten nach einem schweren Dienst",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-secondary mt-0.5 shrink-0">–</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Fallbesprechung */}
            <div className="p-5 sm:p-6 rounded-xl bg-card border border-border">
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                Neuropsychologische Fallbesprechung
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                Einmal im Monat 90 Minuten mit Ihrem Team, vor Ort oder online.
                Das Team bringt ein bis zwei aktuelle, anonymisierte Situationen
                mit. Gemeinsam ordnen wir das Verhalten ein und entwickeln Ideen
                für Kommunikation und Umgang, die im nächsten Dienst umsetzbar
                sind.
              </p>
              <p className="text-sm text-muted/80 italic">
                So bleibt das Gelernte nicht beim Seminartag stehen.
              </p>
            </div>
          </div>

          <p className="text-xs text-muted mb-6">
            Keine Diagnostik oder Behandlung einzelner Bewohner — es geht um das
            Verstehen und Handeln im Team.
          </p>

          {/* Preise */}
          <h4 className="text-sm font-semibold text-foreground mb-3">Preise</h4>
          <PriceTable
            rows={[
              { label: "Impulsvortrag", detail: "60–90 Minuten, vor Ort in Berlin oder online", price: "290 €" },
              { label: "Fallbesprechung", detail: "einzelner Termin, 90 Minuten", price: "250 €" },
              { label: "Fallbesprechung im Abo", detail: "ab 6 Terminen, monatlich, je Termin", price: "220 €" },
            ]}
          />
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 sm:px-6"><hr className="border-border" /></div>

      {/* ================================================================ */}
      {/* KOMBINIEREN UND SPAREN */}
      {/* ================================================================ */}
      <section className="py-10 sm:py-14 bg-card">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-6">
            Kombinieren und Sparen
          </h2>
          <PriceTable
            rows={[
              {
                label: "Teamtag",
                detail: "Vormittag \u201EVerhalten verstehen\u201C + Nachmittag \u201EBelastendes gut verarbeiten\u201C, eine Gruppe",
                price: "1.250 €",
              },
              {
                label: "Jahrespaket",
                detail: "4 Halbtage im Jahr, Themen frei wählbar, Termine verbindlich planbar",
                price: "2.500 €",
              },
              {
                label: "Träger mit mehreren Einrichtungen",
                detail: "Paket über mehrere Häuser und Termine",
                price: "auf Anfrage",
              },
            ]}
          />
          <p className="text-xs text-muted mt-3">
            Fortbildungen können als Maßnahme aus der Gefährdungsbeurteilung
            (Angebot 04) dokumentiert werden.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 sm:px-6"><hr className="border-border" /></div>

      {/* ================================================================ */}
      {/* 04 IHRE ORGANISATION */}
      {/* ================================================================ */}
      <section id="organisation" className="py-12 sm:py-16 md:py-20 bg-background scroll-mt-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            04 · Ihre Organisation
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-2">
            Gefährdungsbeurteilung psychischer Belastung
          </h2>
          <p className="text-base sm:text-lg text-muted mb-6">
            für Pflegeeinrichtungen — vom Check bis zum Maßnahmenplan
          </p>

          <p className="text-sm sm:text-base text-muted leading-relaxed mb-8">
            Das Arbeitsschutzgesetz (§5 ArbSchG) verpflichtet jeden Arbeitgeber,
            auch psychische Belastungen zu beurteilen. Ich unterstütze Sie als
            neutrale, externe Person — mit einem kurzen Check Ihres bisherigen
            Stands oder durch den gesamten Prozess bis zum fertigen, prüfbaren
            Maßnahmenplan.
          </p>

          {/* GBU-Check */}
          <div className="mb-8 p-5 sm:p-6 rounded-xl bg-card border border-border">
            <h3 className="text-base sm:text-lg font-bold text-foreground mb-3">
              Einstieg: GBU-Check
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Ich sichte Ihre vorhandene Gefährdungsbeurteilung, spreche mit
              Leitung und Mitarbeitervertretung und gebe Ihnen eine schriftliche
              Rückmeldung: Was ist erfüllt, wo sind Lücken, welche nächsten
              Schritte sind sinnvoll. Umfang ca. ein Tag.
            </p>
          </div>

          {/* Komplettbegleitung */}
          <div className="mb-8 p-5 sm:p-6 rounded-xl bg-card border border-border">
            <h3 className="text-base sm:text-lg font-bold text-foreground mb-3">
              Komplettbegleitung
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
              {[
                { label: "Laufzeit", value: "ca. 2–3 Monate" },
                { label: "Ihr Aufwand", value: "wenige Termine, ca. 15 Min. pro Mitarbeitendem" },
                { label: "Methode", value: "BGW-Befragung (ab 50 MA) oder Analyse-Workshops" },
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-lg bg-background border border-border">
                  <p className="text-xs text-muted uppercase tracking-wide mb-1">{item.label}</p>
                  <p className="text-xs sm:text-sm font-medium text-foreground">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {[
                { step: "1", title: "Auftakt", desc: "Ziele und Ablauf mit Leitung, Mitarbeitervertretung, Fachkraft für Arbeitssicherheit und Betriebsarzt festlegen · Woche 1" },
                { step: "2", title: "Ermittlung", desc: "Anonyme Befragung oder Analyse-Workshops · Woche 2–5" },
                { step: "3", title: "Beurteilung", desc: "Auswertung, Ergebnisbericht, Vorstellung im Leitungskreis · Woche 6–7" },
                { step: "4", title: "Maßnahmen", desc: "Workshop, in dem Mitarbeitende und Leitung konkrete Maßnahmen entwickeln · Woche 8–9" },
                { step: "5", title: "Dokumentation", desc: "Maßnahmenplan mit Verantwortlichen und Terminen, Abschlussgespräch · Woche 10–12" },
              ].map((block) => (
                <div key={block.step} className="flex gap-3 sm:gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-secondary">{block.step}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{block.title}</h4>
                    <p className="text-sm text-muted leading-relaxed">{block.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ergebnis */}
          <div className="mb-6 p-4 sm:p-5 rounded-xl bg-secondary/5 border border-secondary/15">
            <h4 className="text-sm font-semibold text-foreground mb-2">Ergebnis</h4>
            <p className="text-sm text-muted leading-relaxed">
              Ergebnisbericht mit den Belastungsschwerpunkten, Maßnahmenplan mit
              Verantwortlichen und Terminen, Dokumentation nach dem
              Arbeitsschutzgesetz — vorlegbar bei der Aufsichtsbehörde.
            </p>
          </div>

          {/* Preise */}
          <h4 className="text-sm font-semibold text-foreground mb-3">Preise</h4>
          <PriceTable
            rows={[
              { label: "GBU-Check", detail: "Sichtung, Gespräch, schriftliche Rückmeldung", price: "750 €" },
              { label: "Gefährdungsbeurteilung", detail: "bis 50 Mitarbeitende, ein Standort, alle fünf Schritte", price: "ab 2.500 €" },
              { label: "Größere Einrichtungen", detail: "oder mehrere Standorte", price: "auf Anfrage" },
              { label: "Wirksamkeitskontrolle", detail: "optional, nach 6–12 Monaten", price: "auf Anfrage" },
            ]}
          />
          <p className="text-xs text-muted mt-2">
            Der Preis des GBU-Checks wird angerechnet, wenn Sie innerhalb von
            drei Monaten die Komplettbegleitung beauftragen. Anonym: Ausgewertet
            werden nur ausreichend große Gruppen.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 sm:px-6"><hr className="border-border" /></div>

      {/* ================================================================ */}
      {/* SO GEHT ES LOS */}
      {/* ================================================================ */}
      <section className="py-12 sm:py-16 md:py-20 bg-card">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            Zusammenarbeit
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-8">
            So geht es los
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Vorgespräch",
                desc: "Kostenlos, 20–30 Minuten, telefonisch oder online: Wir klären, was Ihr Team beschäftigt und welches Angebot passt.",
              },
              {
                step: "2",
                title: "Angebot",
                desc: "Sie erhalten ein verbindliches Angebot mit Format, Schwerpunkt, Termin und Preis.",
              },
              {
                step: "3",
                title: "Durchführung",
                desc: "In Ihrer Einrichtung, mit Beispielen aus Ihrem Alltag und abgestimmt auf Ihren Dienstplan.",
              },
              {
                step: "4",
                title: "Rückmeldung",
                desc: "Eine kurze Auswertung, auf Wunsch mit Empfehlungen für nächste Schritte.",
              },
            ].map((block) => (
              <div key={block.step} className="text-center sm:text-left">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mx-auto sm:mx-0 mb-3">
                  <span className="text-sm font-bold text-secondary">{block.step}</span>
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{block.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{block.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted mt-6">
            Im Preis enthalten sind Vorgespräch, Vorbereitung, Durchführung,
            Handouts und Teilnahmebescheinigungen. Innerhalb Berlins fallen
            keine Fahrtkosten an.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            Lassen Sie uns sprechen.
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto">
            20 Minuten, telefonisch oder online — unverbindlich.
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
