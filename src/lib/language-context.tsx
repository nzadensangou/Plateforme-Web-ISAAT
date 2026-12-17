"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Language = "fr" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (fr: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load saved language from localStorage
    const saved = localStorage.getItem("issat-language") as Language | null;
    if (saved) setLanguage(saved);
  }, []);

  const setLanguageWithPersist = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("issat-language", lang);
  };

  const t = (fr: string, en: string) => (language === "fr" ? fr : en);

  if (!mounted) {
    // Return a provider that doesn't render children until mounted to avoid hydration mismatch
    return (
      <LanguageContext.Provider
        value={{ language: "fr", setLanguage: () => {}, t: (fr: string) => fr }}
      >
        {children}
      </LanguageContext.Provider>
    );
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: setLanguageWithPersist, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
