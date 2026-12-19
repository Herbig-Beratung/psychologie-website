import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import Providers from "@/app/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://herbig-beratung.de";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Lukas Herbig – Psychologische Beratung in Berlin | Neuropsychologie, Verkehrspsychologie, Gutachten",
    template: "%s — Herbig Beratung",
  },
  description:
    "Psychologische Beratung in Berlin: Neuropsychologie, Verkehrspsychologie und Gutachten. Fachlich fundiert, verständlich erklärt und aus der klinischen Praxis.",
  keywords: [
    "Psychologische Beratung Berlin",
    "Neuropsychologie Berlin",
    "Verkehrspsychologie Berlin",
    "Gutachten Psychologie Berlin",
    "Lukas Herbig Psychologe Berlin",
  ],
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    siteName: "Herbig Beratung — Psychologische Beratung in Berlin",
    title:
      "Lukas Herbig – Psychologische Beratung in Berlin | Neuropsychologie, Verkehrspsychologie, Gutachten",
    description:
      "Psychologische Beratung in Berlin: Neuropsychologie, Verkehrspsychologie und Gutachten. Fachlich fundiert, verständlich erklärt und aus der klinischen Praxis.",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Herbig Beratung — Psychologische Beratung in Berlin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Lukas Herbig – Psychologische Beratung in Berlin | Neuropsychologie, Verkehrspsychologie, Gutachten",
    description:
      "Psychologische Beratung in Berlin: Neuropsychologie, Verkehrspsychologie und Gutachten. Fachlich fundiert, verständlich erklärt und aus der klinischen Praxis.",
    images: [`${siteUrl}/og-image.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-16671563154"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-16671563154');

            function gtag_report_conversion(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              gtag('event', 'conversion', {
                'send_to': 'AW-16671563154/kz_OCMiE2_obEJK7z40-',
                'event_callback': callback
              });
              return false;
            }
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Herbig Beratung \u2014 Psychologische Beratung in Berlin",
              description:
                "Psychologische Beratung, Fortbildung und Gutachten in Berlin \u2013 Neuropsychologie und Verkehrspsychologie.",
              url: "https://herbig-beratung.de",
              telephone: "+493098596064",
              email: "kontakt@herbig-beratung.de",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Paul-Robeson-Straße 3",
                addressLocality: "Berlin",
                postalCode: "10439",
                addressCountry: "DE",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 52.5488,
                longitude: 13.4105,
              },
              areaServed: {
                "@type": "City",
                name: "Berlin",
              },
              priceRange: "€€",
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                ],
                opens: "09:00",
                closes: "18:00",
              },
              sameAs: [],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Leistungen",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Verhalten verstehen \u2014 Seminar f\u00FCr Pflege- und Betreuungskr\u00E4fte",
                      description:
                        "Inhouse-Fortbildung: Was im Gehirn passiert und was das f\u00FCr die Pflege bedeutet. Demenz, Delir, herausforderndes Verhalten, Hirnscha\u0308digung.",
                    },
                    price: "700",
                    priceCurrency: "EUR",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Belastendes gut verarbeiten \u2014 Seminar f\u00FCr Pflegeteams",
                      description:
                        "Inhouse-Fortbildung: Psychisch stark bleiben im Pflegealltag. Belastung verstehen, verarbeiten, sich gegenseitig st\u00FCtzen.",
                    },
                    price: "700",
                    priceCurrency: "EUR",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Impulsvortrag & Neuropsychologische Fallbesprechung",
                      description:
                        "Kurzer Einstieg in der Teambesprechung oder regelm\u00E4\u00DFige Fallbesprechung mit dem Pflegeteam.",
                    },
                    price: "220",
                    priceCurrency: "EUR",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Gef\u00E4hrdungsbeurteilung psychischer Belastung",
                      description:
                        "Begleitung der psychischen Gef\u00E4hrdungsbeurteilung nach \u00A75 ArbSchG \u2014 vom GBU-Check bis zum pr\u00FCff\u00E4higen Ma\u00DFnahmenplan.",
                    },
                    price: "750",
                    priceCurrency: "EUR",
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Suspense>
          <Providers>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <CookieBanner />
          </Providers>
        </Suspense>
      </body>
    </html>
  );
}
