import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gutachten",
  description: "Gutachten — Coming soon.",
};

export default function GutachtenPage() {
  return (
    <section className="relative py-20 sm:py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark" />
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 text-center">
        <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
          Gutachten · Berlin
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
          Coming soon
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed mb-8">
          Dieses Angebot ist im Aufbau. Bei Fragen erreichen Sie mich jederzeit.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center min-h-11 px-8 py-3.5 bg-secondary text-white font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm sm:text-base"
        >
          Kontakt aufnehmen
        </Link>
      </div>
    </section>
  );
}
