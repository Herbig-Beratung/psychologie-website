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
      "Fortbildung & Beratung für Pflegeeinrichtungen in Berlin — Lukas Herbig",
    template: "%s — Lukas Herbig",
  },
  description:
    "Fortbildung und Beratung für Pflegeeinrichtungen in Berlin: psychische Gesundheit im Team, Gefährdungsbeurteilung nach §5 ArbSchG, neuropsychologisches Wissen für den Pflegealltag.",
  keywords: [
    "Fortbildung Pflegeeinrichtungen Berlin",
    "Psychische Gefährdungsbeurteilung Pflege Berlin",
    "Neuropsychologie Fortbildung Pflege",
    "Psychische Belastung Pflegekräfte",
    "Gefährdungsbeurteilung §5 ArbSchG Pflege",
    "Demenz Fortbildung Pflegeteam",
    "Resilienz Pflege Berlin",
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
    siteName: "Lukas Herbig — Fortbildung & Beratung für Pflegeeinrichtungen",
    title:
      "Fortbildung & Beratung für Pflegeeinrichtungen in Berlin — Lukas Herbig",
    description:
      "Psychische Gesundheit im Team, Gefährdungsbeurteilung und neuropsychologisches Wissen — Fortbildung und Beratung für Pflegeeinrichtungen in Berlin.",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Lukas Herbig — Fortbildung & Beratung für Pflegeeinrichtungen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Fortbildung & Beratung für Pflegeeinrichtungen in Berlin — Lukas Herbig",
    description:
      "Psychische Gesundheit im Team, Gefährdungsbeurteilung und neuropsychologisches Wissen für den Pflegealltag.",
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
              name: "Lukas Herbig — Fortbildung & Beratung für Pflegeeinrichtungen",
              description:
                "Fortbildung und Beratung für Pflegeeinrichtungen in Berlin: psychische Gesundheit im Team, Gefährdungsbeurteilung nach §5 ArbSchG, neuropsychologisches Wissen für den Pflegealltag.",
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
                name: "Angebote für Pflegeeinrichtungen",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Fortbildung für Pflegeteams",
                      description:
                        "Inhouse-Fortbildung: Belastendes gut verarbeiten und psychisch stark bleiben im Pflegealltag.",
                    },
                    price: "700",
                    priceCurrency: "EUR",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Psychische Gefährdungsbeurteilung für Pflegeeinrichtungen",
                      description:
                        "Begleitung der psychischen Gefährdungsbeurteilung nach §5 ArbSchG — Erhebung, Maßnahmen, prüffähige Dokumentation.",
                    },
                    price: "2500",
                    priceCurrency: "EUR",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Neuropsychologische Fortbildung für Pflegeteams",
                      description:
                        "Verhalten verstehen: Was im Gehirn passiert und was das für die Pflege bedeutet. Demenz, Delir, herausforderndes Verhalten.",
                    },
                    price: "700",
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
