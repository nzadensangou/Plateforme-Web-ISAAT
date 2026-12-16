"use client";

import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { OpportunitesList } from "@/components/opportunites-list";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ph } from "@/lib/placeholders";

export default function OpportunitesPage() {
  const { locale } = useI18n();
  const fr = locale === "fr";
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="page-hero-visual">
          <div className="hero-media" aria-hidden="true">
            <Image src={ph.research} alt="" fill priority sizes="100vw" />
            <div className="hero-scrim" />
          </div>
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: fr ? "Stages & emplois" : "Internships & jobs" }]} />
            <p className="eyebrow">{fr ? "Carrières" : "Careers"}</p>
            <h1>{fr ? "Stages et emplois" : "Internships & jobs"}</h1>
            <p className="page-lead">{fr ? "Des opportunités partagées par les partenaires de l’ISAAT pour accompagner votre insertion." : "Opportunities shared by ISAAT partners to support your career path."}</p>
          </div>
        </section>
        <div className="page-shell">
          <OpportunitesList />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
