"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

const VAT_NOTE = "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.";

function PriceTable({
  rows,
}: {
  rows: { label: string; detail: string; price: string }[];
}) {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      {rows.map((row, i) => (
        <div
          key={row.label}
          className={`flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4 px-4 sm:px-5 py-3 ${
            i % 2 === 0 ? "bg-card" : "bg-background"
          }`}
        >
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">{row.label}</p>
            <p className="text-xs text-muted">{row.detail}</p>
          </div>
          <div className="sm:text-right shrink-0">
            <p className="text-sm font-bold text-foreground">{row.price}</p>
            <p className="text-[11px] text-muted mt-0.5 leading-snug">{VAT_NOTE}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Bausteine({
  blocks,
}: {
  blocks: { title: string; items: string[] }[];
}) {
  return (
    <div className="space-y-4">
      {blocks.map((block) => (
        <div key={block.title}>
          <h4 className="text-sm font-semibold text-foreground mb-1.5">{block.title}</h4>
          <ul className="space-y-1">
            {block.items.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-muted">
                <span className="text-secondary mt-1 shrink-0">·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const offers: {
  id: string;
  title: string;
  meta: string;
  description: string;
  items: string[];
  price: string;
  details: ReactNode;
}[] = [
  {
    id: "bewohner",
    title: "Verhalten verstehen",
    meta: "Fortbildung · ab 700 €",
    description:
      "Fortbildung dazu, warum Menschen sich so verhalten und wie Pflege und Kommunikation darauf eingehen können.",
    items: [
      "Kognitive Einschränkungen erkennen und einordnen",
      "Demenz, Delir und Depression unterscheiden",
      "Herausforderndes Verhalten verstehen",
    ],
    price: "ab 700 €",
    details: (
      <div className="space-y-5">
        <p className="text-sm text-muted">
          Tag (8 UE) oder Halbtag (4 UE) · inhouse · bis 15 Personen
        </p>
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-1">
            Variante A · Demenz & Delir
          </h4>
          <p className="text-xs text-muted mb-3">
            Für Pflegeheime, Tagespflege und ambulante Dienste der Altenhilfe
          </p>
          <Bausteine
            blocks={[
              {
                title: "Baustein 1 — Kognition verstehen",
                items: [
                  "Aufmerksamkeit, Gedächtnis, Orientierung",
                  "Einschränkungen im Pflegealltag",
                  "Warum jemand „unkooperativ“ wirkt",
                ],
              },
              {
                title: "Baustein 2 — Demenz, Delir oder Depression?",
                items: [
                  "Die drei „D“ im Vergleich",
                  "Das übersehene ruhige Delir",
                  "Vorbeugung im Alltag",
                ],
              },
              {
                title: "Baustein 3 — Herausforderndes Verhalten",
                items: [
                  "Ursachen strukturiert suchen",
                  "Schmerzen als übersehene Ursache",
                  "Angepasste Kommunikation",
                  "Fallarbeit",
                ],
              },
            ]}
          />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-1">
            Variante B · Nach der Hirnschädigung
          </h4>
          <p className="text-xs text-muted mb-3">
            Für Intensivpflege, Phase F, Junge Pflege und Eingliederungshilfe
          </p>
          <Bausteine
            blocks={[
              {
                title: "Baustein 1 — Was nach einer Hirnschädigung passiert",
                items: [
                  "Bewusstseinsstörungen und Wachkoma: Reaktionen wahrnehmen und deuten",
                  "Aphasie, Neglect, Apraxie im Pflegealltag",
                ],
              },
              {
                title: "Baustein 2 — Verändertes Verhalten",
                items: [
                  "Antriebsminderung, Enthemmung, Reizbarkeit",
                  "Fehlende Krankheitseinsicht",
                  "Erschöpfung und Reizüberflutung",
                ],
              },
              {
                title: "Baustein 3 — Kommunikation und Umgang",
                items: [
                  "Verständigung bei Aphasie",
                  "Struktur, Reize und Pausen gestalten",
                  "Junge Bewohner: Verlust, Trauer, Wut",
                  "Fallarbeit",
                ],
              },
            ]}
          />
        </div>
        <PriceTable
          rows={[
            { label: "Tagesseminar", detail: "8 UE, bis 15 Teilnehmende", price: "1.200 €" },
            { label: "Halbtag", detail: "4 UE, bis 15 Teilnehmende", price: "700 €" },
            { label: "Zwei Halbtage", detail: "2 × 4 UE am selben Tag, zwei Gruppen", price: "1.300 €" },
          ]}
        />
        <p className="text-xs text-muted">
          Mit Teilnahmebescheinigung. Keine medizinische Diagnostik, Medikation
          oder Deeskalationstechniken.
        </p>
      </div>
    ),
  },
  {
    id: "team",
    title: "Belastendes verarbeiten",
    meta: "Fortbildung · ab 700 €",
    description:
      "Fortbildung, die Pflegeteams hilft, belastende Situationen gut zu verarbeiten und psychisch stark zu bleiben.",
    items: [
      "Belastung und Frühwarnzeichen erkennen",
      "Nach Aggression, Sterben oder Konflikten verarbeiten",
      "Sich im Team gegenseitig stützen",
    ],
    price: "ab 700 €",
    details: (
      <div className="space-y-5">
        <p className="text-sm text-muted">
          Tag (8 UE) oder Halbtag (4 UE) · in Ihrer Einrichtung · bis 15 Personen
        </p>
        <Bausteine
          blocks={[
            {
              title: "Baustein 1 — Verstehen",
              items: [
                "Belastung und Beanspruchung",
                "Emotionale Arbeit",
                "Umgang mit dem eigenen Anspruch",
                "Frühwarnzeichen von Erschöpfung",
              ],
            },
            {
              title: "Baustein 2 — Verarbeiten",
              items: [
                "Reaktionen nach Aggression, Sterben, Konflikten",
                "Kurze Methoden für den Dienst",
                "Abschalten nach dem Dienst",
              ],
            },
            {
              title: "Baustein 3 — Sich gegenseitig stützen",
              items: [
                "Kollegiale Unterstützung",
                "Überlastung ansprechen",
                "Hilfsangebote kennen",
                "Persönlicher Transfer",
              ],
            },
          ]}
        />
        <PriceTable
          rows={[
            { label: "Tagesseminar", detail: "8 UE, bis 15 Teilnehmende", price: "1.200 €" },
            { label: "Halbtag", detail: "4 UE, bis 15 Teilnehmende", price: "700 €" },
            { label: "Zwei Halbtage", detail: "2 × 4 UE am selben Tag, zwei Gruppen", price: "1.300 €" },
          ]}
        />
        <p className="text-xs text-muted">
          Deeskalations- und Sicherheitstraining, Moderation von Teamkonflikten,
          Einzelberatung oder Therapie sind nicht Teil des Seminars.
        </p>
      </div>
    ),
  },
  {
    id: "einstieg",
    title: "Impulsvortrag & Fallbesprechung",
    meta: "ab 220 €",
    description:
      "Kurzer Einstieg in der Teambesprechung oder regelmäßige Fallbesprechung mit Ihrem Team.",
    items: [
      "Impulsvortrag in Ihrer Teambesprechung",
      "Neuropsychologische Fallbesprechung",
      "Einmalig oder als monatliches Abo",
    ],
    price: "ab 220 €",
    details: (
      <div className="space-y-5">
        <p className="text-sm text-muted">
          60–90 Minuten · einmalig oder monatlich · vor Ort oder online
        </p>
        <Bausteine
          blocks={[
            {
              title: "Impulsvortrag",
              items: [
                "„Ist das noch Demenz — oder ein Delir?“",
                "„Warum ist Herr M. so gereizt?“ — Verhalten nach einer Hirnschädigung",
                "Schmerzen erkennen, wenn jemand sie nicht sagen kann",
                "Gut abschalten nach einem schweren Dienst",
              ],
            },
            {
              title: "Fallbesprechung",
              items: [
                "Einmal im Monat 90 Minuten mit Ihrem Team",
                "Ein bis zwei aktuelle, anonymisierte Situationen",
                "Ideen für Kommunikation und Umgang im nächsten Dienst",
              ],
            },
          ]}
        />
        <PriceTable
          rows={[
            { label: "Impulsvortrag", detail: "60–90 Minuten, vor Ort in Berlin oder online", price: "290 €" },
            { label: "Fallbesprechung", detail: "einzelner Termin, 90 Minuten", price: "250 €" },
            { label: "Fallbesprechung im Abo", detail: "ab 6 Terminen, monatlich, je Termin", price: "220 €" },
          ]}
        />
        <p className="text-xs text-muted">
          Keine Diagnostik oder Behandlung einzelner Bewohner — es geht um das
          Verstehen und Handeln im Team.
        </p>
      </div>
    ),
  },
  {
    id: "organisation",
    title: "Gefährdungsbeurteilung psychischer Belastung",
    meta: "ab 750 €",
    description:
      "Unterstützung vom kurzen Check bis zum prüfbaren Maßnahmenplan nach § 5 ArbSchG.",
    items: [
      "GBU-Check: Wo stehen Sie?",
      "Komplettbegleitung bis zum Maßnahmenplan",
      "Prüffähige Dokumentation nach §5 ArbSchG",
    ],
    price: "ab 750 €",
    details: (
      <div className="space-y-5">
        <p className="text-sm text-muted">
          GBU-Check ca. 1 Tag · Komplettbegleitung ca. 2–3 Monate · vor Ort
        </p>
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-2">Ablauf in fünf Schritten</h4>
          <ol className="space-y-2">
            {[
              "Auftakt: Ziele und Ablauf festlegen · Woche 1",
              "Ermittlung: anonyme Befragung oder Analyse-Workshops · Woche 2–5",
              "Beurteilung: Auswertung, Ergebnisbericht, Vorstellung · Woche 6–7",
              "Maßnahmen: Workshop mit Mitarbeitenden und Leitung · Woche 8–9",
              "Dokumentation: Maßnahmenplan und Abschlussgespräch · Woche 10–12",
            ].map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-muted">
                <span className="w-6 h-6 rounded-full bg-secondary/10 text-secondary text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <PriceTable
          rows={[
            { label: "GBU-Check", detail: "Sichtung, Gespräch, schriftliche Rückmeldung", price: "750 €" },
            { label: "Gefährdungsbeurteilung", detail: "bis 50 Mitarbeitende, ein Standort, alle fünf Schritte", price: "ab 2.500 €" },
            { label: "Größere Einrichtungen", detail: "oder mehrere Standorte", price: "auf Anfrage" },
            { label: "Wirksamkeitskontrolle", detail: "optional, nach 6–12 Monaten", price: "auf Anfrage" },
          ]}
        />
        <p className="text-xs text-muted">
          Der Preis des GBU-Checks wird angerechnet, wenn Sie innerhalb von drei
          Monaten die Komplettbegleitung beauftragen. Ausgewertet werden nur
          ausreichend große Gruppen.
        </p>
      </div>
    ),
  },
];

export default function NeuroOffers() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <span id="neuropsychologie" className="sr-only">
        Neuropsychologische Themen
      </span>
      {offers.map((offer, index) => {
        const isOpen = openId === offer.id;
        const panelId = `details-${offer.id}`;
        return (
          <article
            key={offer.id}
            id={offer.id}
            className="rounded-2xl bg-card border border-border overflow-hidden scroll-mt-20"
          >
            <div className="p-4 sm:p-6">
              <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
                0{index + 1}
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                {offer.title}
              </h3>
              <p className="text-xs text-muted mb-3">{offer.meta}</p>
              <p className="text-sm text-muted leading-relaxed mb-3">
                {offer.description}
              </p>
              <ul className="space-y-1.5 mb-3">
                {offer.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted">
                    <svg
                      className="w-4 h-4 text-secondary mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-lg font-bold text-foreground">{offer.price}</p>
              <p className="text-[11px] text-muted mt-1 mb-3 leading-snug">{VAT_NOTE}</p>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 bg-secondary text-white text-sm font-medium rounded-lg hover:bg-secondary/90 transition-colors"
                >
                  Anfragen
                </Link>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : offer.id)}
                  className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 border border-border text-foreground text-sm font-medium rounded-lg hover:bg-background transition-colors"
                >
                  {isOpen ? "Details schließen" : "Details"}
                </button>
              </div>
            </div>
            {isOpen && (
              <div
                id={panelId}
                className="border-t border-border bg-background px-5 sm:px-6 py-5"
              >
                {offer.details}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
