"use client";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { OpportunitesList } from "@/components/opportunites-list";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";

export default function OpportunitesPage() {
  const { locale } = useI18n();
  const fr = locale === "fr";
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <div className="page-hero">
          <div className="page-hero-inner">
            <p className="eyebrow">ISAAT</p>
            <h1>{fr ? "Stages et emplois" : "Internships & jobs"}</h1>
            <p className="page-lead">{fr ? "Opportunités publiées par les partenaires de l'ISAAT." : "Opportunities published by ISAAT partners."}</p>
          </div>
        </div>
        <div className="page-shell">
          <OpportunitesList />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
