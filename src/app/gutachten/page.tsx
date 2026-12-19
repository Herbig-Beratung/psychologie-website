import type { Metadata } from "next";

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
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
          Coming soon
        </h1>
      </div>
    </section>
  );
}
