import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import Placeholder from "@/components/Placeholder";

export const metadata: Metadata = {
  title: {
    absolute:
      "MPU-Vorbereitung & verkehrspsychologische Beratung in Berlin | Lukas Herbig",
  },
  description:
    "MPU-Vorbereitung (kompakt oder intensiv) und verkehrspsychologische Einzelintervention mit Teilnahmebestätigung für das Gericht. Psychologe M. Sc. in Berlin. Kostenloses Erstgespräch.",
};

const angebote = [
  {
    number: "01",
    title: "Verkehrspsychologische Einzelintervention",
    subtitle: "Für laufende Strafverfahren · 90 Minuten, einmalig",
    text: "Eine strukturierte Auseinandersetzung mit dem Verkehrsdelikt, seinen Ursachen und Ihrem künftigen Verhalten – noch bevor eine MPU ansteht.",
    items: [
      "Analyse des Delikts und der Hintergründe",
      "Erarbeitung konkreter Veränderungsschritte",
      "Teilnahmebestätigung zur Vorlage bei Gericht",
    ],
    price: "250 €",
    vat: "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.",
    note: "Ob und wie das Gericht die Teilnahme berücksichtigt, liegt allein in dessen Ermessen.",
  },
  {
    number: "02",
    title: "MPU-Vorbereitung Kompakt",
    subtitle: "3 Sitzungen à 2 Stunden",
    text: "Für überschaubare Fälle, in denen die Veränderung bereits begonnen hat und es vor allem um Struktur und Sicherheit für das Gutachtergespräch geht.",
    items: [
      "Unterstützung bei der Akteneinsicht und Auswertung der Führerscheinakte",
      "Aufarbeitung des Delikts und der persönlichen Hintergründe",
      "Planung der erforderlichen Abstinenz- bzw. Nachweiszeiträume",
      "Vorbereitung auf Ablauf und Gesprächssituation der MPU",
    ],
    price: "600 €",
    vat: "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.",
  },
  {
    number: "03",
    title: "MPU-Vorbereitung Intensiv",
    badge: "Bei komplexeren Fällen",
    subtitle: "8 Sitzungen à 2 Stunden",
    text: "Für Fälle, in denen eine tiefere psychologische Aufarbeitung nötig ist – etwa bei problematischem Konsum von Alkohol oder Drogen, wiederholten Auffälligkeiten oder ausgeprägten Persönlichkeitsfaktoren wie Impulsivität oder Aggressivität.",
    items: [
      "Alle Inhalte der Kompaktvariante",
      "Vertiefte Auseinandersetzung mit Entstehung und Funktion des Verhaltens",
      "Aufbau stabiler Strategien gegen Rückfälle",
      "Begleitung über den gesamten Abstinenzzeitraum",
    ],
    price: "1.600 €",
    vat: "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.",
  },
];

const schritte = [
  {
    title: "Erstgespräch",
    text: "Wir klären Ihre Ausgangslage, die Fragestellung der Behörde und das passende Angebot.",
  },
  {
    title: "Akteneinsicht und Planung",
    text: "Wir fordern Ihre Führerscheinakte an, werten sie gemeinsam aus und planen, ob und welche Abstinenznachweise Sie brauchen und wann der richtige Zeitpunkt für die MPU ist.",
  },
  {
    title: "Psychologische Aufarbeitung",
    text: "In den Sitzungen arbeiten wir an den Ursachen, an Ihren Veränderungen und an der Frage, wie Sie diese dauerhaft absichern.",
  },
  {
    title: "Vorbereitung auf die Untersuchung",
    text: "Sie wissen, was in der MPU auf Sie zukommt, und können Ihre Entwicklung offen und nachvollziehbar schildern.",
  },
];

export default function VerkehrspsychologiePage() {
  return (
    <>
      <section className="relative py-14 sm:py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            Verkehrspsychologie · Berlin
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white leading-tight mb-3 sm:mb-4">
            Den Führerschein zurück – mit einer professionellen Vorbereitung
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl leading-relaxed mb-8">
            Ob Alkohol, Drogen, Punkte oder Auffälligkeiten im Straßenverkehr:
            Ich begleite Sie fachlich fundiert auf dem
            Weg zur MPU oder im laufenden Strafverfahren. Gemeinsam arbeiten wir
            heraus, was passiert ist, was sich verändert hat und wie Sie das
            nachvollziehbar darstellen.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-7 py-3.5 sm:py-3 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm"
            >
              Kostenloses Erstgespräch vereinbaren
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
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-2 sm:mb-3">
              Angebote
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Drei Wege – passend zu Ihrer Situation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {angebote.map((angebot) => (
              <article
                key={angebot.number}
                className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300 flex flex-col"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <p className="text-secondary text-xs font-semibold uppercase tracking-wider">
                    {angebot.number}
                  </p>
                  {angebot.badge && (
                    <span className="inline-flex items-center rounded-full bg-secondary/10 px-2.5 py-1 text-[11px] font-semibold text-secondary">
                      {angebot.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">
                  {angebot.title}
                </h3>
                <p className="text-xs text-muted mb-4">{angebot.subtitle}</p>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {angebot.text}
                </p>
                <ul className="space-y-2 mb-6 flex-1">
                  {angebot.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <svg className="w-4 h-4 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4 border-t border-border">
                  <p className="text-lg font-bold text-foreground">
                    {angebot.price}
                  </p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    {angebot.vat}
                  </p>
                  {angebot.note && (
                    <p className="text-xs text-muted mt-2 leading-relaxed">
                      {angebot.note}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-card">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <div className="rounded-2xl border border-secondary/20 bg-secondary-light p-6 sm:p-8 md:p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Erst sprechen, dann entscheiden
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
              In einem kostenfreien und unverbindlichen Erstgespräch von 20
              Minuten schauen wir uns Ihre Situation gemeinsam an. Ich sage
              Ihnen ehrlich, welches Angebot sinnvoll ist – und auch, wenn Sie
              gerade noch keine Vorbereitung brauchen.
            </p>
            <ul className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-2 sm:gap-4 mb-6 text-sm text-foreground">
              <li>Kostenlos und unverbindlich</li>
              <li className="hidden sm:block text-secondary" aria-hidden="true">·</li>
              <li>Telefonisch oder per Video</li>
              <li className="hidden sm:block text-secondary" aria-hidden="true">·</li>
              <li>
                <Placeholder>[Rückmeldung innerhalb von 48 Stunden]</Placeholder>
              </li>
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm sm:text-base"
            >
              Erstgespräch vereinbaren
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            So läuft die MPU-Vorbereitung ab
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-8">
            Der Weg in vier Schritten
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {schritte.map((schritt, i) => (
              <div key={schritt.title}>
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mb-3">
                  <span className="text-sm font-bold text-secondary">{i + 1}</span>
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">
                  {schritt.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{schritt.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-card">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            Warum bei mir?
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-8">
            Psychologische Fachkompetenz statt Auswendiglernen
          </h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm sm:text-base text-muted leading-relaxed">
              <svg className="w-5 h-5 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>
                <strong className="text-foreground">Psychologe M. Sc.</strong> mit
                klinischem Schwerpunkt und Erfahrung in der neurologischen
                Rehabilitation
              </span>
            </li>
            <li className="flex items-start gap-3 text-sm sm:text-base text-muted leading-relaxed">
              <svg className="w-5 h-5 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>
                <strong className="text-foreground">
                  Seit <Placeholder>[Jahr]</Placeholder> in der
                  verkehrspsychologischen Beratung tätig
                </strong>
              </span>
            </li>
            <li className="flex items-start gap-3 text-sm sm:text-base text-muted leading-relaxed">
              <svg className="w-5 h-5 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>
                <strong className="text-foreground">Ehrliche Einschätzung</strong>:
                Ich trainiere keine auswendig gelernten Antworten – Gutachter
                erkennen das. Ziel ist eine echte, belegbare Veränderung.
              </span>
            </li>
            <li className="flex items-start gap-3 text-sm sm:text-base text-muted leading-relaxed">
              <svg className="w-5 h-5 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>
                <strong className="text-foreground">Transparente Festpreise</strong>{" "}
                ohne versteckte Zusatzkosten
              </span>
            </li>
            <li className="flex items-start gap-3 text-sm sm:text-base text-muted leading-relaxed">
              <svg className="w-5 h-5 text-secondary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>
                <strong className="text-foreground">Unabhängig</strong>: keine
                Verbindung zu einer Begutachtungsstelle
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
            FAQ
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-8">
            Häufige Fragen
          </h2>
          <FaqAccordion
            items={[
              {
                q: "Für wen ist eine MPU-Vorbereitung sinnvoll?",
                a: "Für alle, die von der Fahrerlaubnisbehörde zur MPU aufgefordert wurden oder damit rechnen – etwa nach Alkohol- oder Drogenfahrten, wegen zu vieler Punkte oder nach Straftaten mit Verkehrsbezug. Je früher Sie beginnen, desto besser lassen sich Nachweise und Zeitpunkt planen.",
              },
              {
                q: "Welche Variante passt zu mir?",
                a: "Das klären wir im kostenlosen Erstgespräch. Grob gilt: Die Kompaktvariante eignet sich, wenn die Veränderung bereits weit fortgeschritten ist. Die Intensivvariante empfehle ich, wenn hinter dem Delikt ein problematisches Konsummuster, wiederholte Auffälligkeiten oder tieferliegende persönliche Themen stehen.",
              },
              {
                q: "Brauche ich Abstinenznachweise?",
                a: "Das hängt von Ihrem Fall und der Fragestellung der Behörde ab. Häufig werden Nachweise über 6 oder 12 Monate verlangt, die nach den anerkannten Beurteilungskriterien (CTU-Kriterien) erbracht werden müssen. Wir planen gemeinsam, welche Nachweise Sie brauchen und wann Sie damit beginnen sollten – denn nicht anerkannte Nachweise kosten Zeit und Geld.",
              },
              {
                q: "Was bringt die Einzelintervention vor Gericht?",
                a: "Sie erhalten eine Teilnahmebestätigung, die Sie bzw. Ihre Anwältin oder Ihr Anwalt im Strafverfahren vorlegen können, etwa im Zusammenhang mit einem Antrag auf Verkürzung der Sperrfrist. Wie das Gericht die Teilnahme bewertet, entscheidet es selbst; ich empfehle, das Vorgehen mit Ihrer rechtlichen Vertretung abzustimmen.",
              },
              {
                q: "Garantieren Sie, dass ich die MPU bestehe?",
                a: "Nein – und seien Sie vorsichtig bei Anbietern, die das tun. Über das Ergebnis entscheidet allein die Begutachtungsstelle. Was ich Ihnen bieten kann, ist eine gründliche, ehrliche Vorbereitung, die Ihre Chancen realistisch verbessert.",
              },
              {
                q: "Finden die Sitzungen vor Ort oder online statt?",
                a: (
                  <Placeholder>
                    [Vor Ort in Berlin (Paul-Robeson-Str. 3, 10439 Berlin) und/oder online per Video – bitte ergänzen.]
                  </Placeholder>
                ),
              },
              {
                q: "Wie bezahle ich?",
                a: (
                  <Placeholder>
                    [Zahlungsmodalitäten, z. B. Rechnung, Ratenzahlung – bitte ergänzen.]
                  </Placeholder>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            Bereit für den ersten Schritt?
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto">
            Je früher Sie anfangen, desto mehr Spielraum haben Sie bei Nachweisen und Zeitplanung. Vereinbaren Sie jetzt Ihr kostenloses Erstgespräch.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm sm:text-base"
            >
              Erstgespräch vereinbaren
            </Link>
            <a
              href="mailto:kontakt@herbig-beratung.de"
              className="inline-flex items-center justify-center gap-2 text-white/70 hover:text-white transition-colors text-sm py-2"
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
