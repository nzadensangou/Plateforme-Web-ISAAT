import type { ReactNode } from "react";
import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { LanguageProvider } from "@/components/language-provider";
import "./globals.css";

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const displayFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ISAAT | Sciences appliquées et technologies",
  description: "Plateforme de l'ISAAT à Yaoundé : formations, concours, admissions et espaces sécurisés.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
