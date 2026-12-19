import Image from "next/image";
import Link from "next/link";
import NeuroOffers from "@/components/NeuroOffers";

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

const stats = [
  {
    value: "69 %",
    text: "der Pflegeheimbewohner leben mit einer Demenz.",
  },
  {
    value: "80 %",
    text: "der Pflegekräfte haben in zwölf Monaten Gewalt am Arbeitsplatz erlebt.",
  },
  {
    value: "27,8",
    text: "Krankheitstage hatten Pflegekräfte 2025 im Schnitt.",
  },
];

export default function NeuropsychologiePage() {
  return (
    <>
      <section className="relative py-8 sm:py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:gap-6 lg:gap-10">
            <div className="md:w-[55%] lg:w-[52%] shrink-0">
              <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
                Neuropsychologie für Pflege und Betreuung · Berlin
              </p>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-3 sm:mb-4">
                Verhalten verstehen. Teams entlasten.
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl leading-relaxed mb-6 sm:mb-8">
                Neuropsychologisches Wissen aus der Klinik – praxisnah für Ihr
                Pflegeteam, bei Ihnen vor Ort.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center min-h-11 px-7 py-3.5 sm:py-3 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm"
              >
                Kostenloses Erstgespräch vereinbaren
              </Link>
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

      <section className="py-5 sm:py-10 bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="flex md:grid md:grid-cols-3 gap-3 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-1 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="min-w-[78%] sm:min-w-[46%] md:min-w-0 snap-start rounded-xl border border-border bg-background md:bg-transparent md:border-0 px-4 py-3 md:p-0 text-center"
              >
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {stat.text}
                </p>
              </div>
            ))}
          </div>
          <details className="mt-3 md:mt-4 pt-3 border-t border-border">
            <summary className="cursor-pointer text-xs text-muted min-h-11 flex items-center">
              Quellen
            </summary>
            <div className="text-[10px] sm:text-xs text-muted/80 space-y-0.5 pb-2">
              <p>¹ Techniker Krankenkasse, Fehlzeiten-Auswertung 2025 (Mai 2026)</p>
              <p>² BGW-Befragung zu Gewalt in der Pflege, zitiert nach Forum Verlag</p>
              <p>³ Thieme: Demenz und ärztliche Versorgung bei Pflegeheimbewohnern</p>
            </div>
          </details>
        </div>
      </section>

      <section className="py-8 sm:py-16 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-6 sm:mb-10">
            <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-2 sm:mb-3">
              Angebote
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Die Angebote im Überblick
            </h2>
          </div>
          <NeuroOffers />
        </div>
      </section>

      <section className="py-6 sm:py-8 bg-card border-y border-border">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
            Kombinieren und Sparen
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: "Teamtag", price: "1.250 €" },
              { label: "Jahrespaket", price: "2.500 €" },
              { label: "Träger", price: "auf Anfrage" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-background px-4 py-3 flex items-center justify-between gap-3"
              >
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">{item.price}</p>
                  {item.price !== "auf Anfrage" && (
                    <p className="text-[11px] text-muted leading-snug">
                      Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-16 bg-background">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            Zusammenarbeit
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-6">
            So geht es los
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                step: "1",
                title: "Erstgespräch",
                desc: "Kostenlos, telefonisch oder online: Wir klären, welches Angebot passt.",
              },
              {
                step: "2",
                title: "Angebot",
                desc: "Sie erhalten ein verbindliches Angebot mit Format, Termin und Preis.",
              },
              {
                step: "3",
                title: "Durchführung",
                desc: "In Ihrer Einrichtung, abgestimmt auf Ihren Alltag und Dienstplan.",
              },
            ].map((block) => (
              <div key={block.step}>
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mb-3">
                  <span className="text-sm font-bold text-secondary">{block.step}</span>
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{block.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{block.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted mt-5">
            Vorbereitung, Handouts und Teilnahmebescheinigungen inklusive, keine
            Fahrtkosten innerhalb Berlins.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16 md:py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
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
              className="inline-flex items-center justify-center min-h-11 w-full sm:w-auto px-8 py-3.5 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm sm:text-base"
            >
              Erstgespräch vereinbaren
            </Link>
            <a
              href="tel:03098596064"
              className="inline-flex items-center justify-center min-h-11 gap-2 text-white/70 hover:text-white transition-colors text-sm py-2"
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
