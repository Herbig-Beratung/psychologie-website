"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Cookies from "js-cookie";

export type CookieConsent = {
  necessary: boolean;
  analytics: boolean;
};

const COOKIE_NAME = "cookie_consent_v1";

export function getConsent(): CookieConsent | null {
  const raw = Cookies.get(COOKIE_NAME);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as CookieConsent;
  } catch {
    return null;
  }
}

function setConsent(consent: CookieConsent) {
  Cookies.set(COOKIE_NAME, JSON.stringify(consent), { expires: 365 });
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  function acceptAll() {
    setConsent({ necessary: true, analytics: true });
    setVisible(false);
    window.location.reload();
  }

  function acceptNecessary() {
    setConsent({ necessary: true, analytics: false });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-3 max-h-[25vh] overflow-hidden flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:max-h-none sm:py-3">
        <p className="text-xs text-muted leading-snug line-clamp-2 sm:line-clamp-none">
          Notwendige Cookies und optionale Analyse-Cookies. Mehr in der{" "}
          <Link
            href="/datenschutz"
            className="text-secondary hover:text-secondary/80 underline"
          >
            Datenschutzerklärung
          </Link>
          .
        </p>
        <div className="grid grid-cols-2 gap-2 shrink-0 sm:flex">
          <button
            type="button"
            onClick={acceptAll}
            className="min-h-11 px-3 sm:px-5 bg-secondary text-white text-sm font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200"
          >
            Alle akzeptieren
          </button>
          <button
            type="button"
            onClick={acceptNecessary}
            className="min-h-11 px-3 sm:px-5 bg-secondary text-white text-sm font-medium rounded-lg hover:bg-secondary/90 transition-colors duration-200"
          >
            Nur notwendige
          </button>
        </div>
      </div>
    </div>
  );
}
