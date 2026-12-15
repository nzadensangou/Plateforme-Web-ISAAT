"use client";

import Link from "next/link";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { useI18n } from "./language-provider";

type SectionPlaceholderProps = {
  title: string;
  description: string;
};

export function SectionPlaceholder({ title, description }: SectionPlaceholderProps) {
  const { t } = useI18n();
  return (
    <>
      <SiteHeader />
      <main id="contenu" className="page-shell">
        <div className="page-card">
          <p className="eyebrow">ISAAT · Yaoundé</p>
          <h1>{title}</h1>
          <p>{description}</p>
          <Link className="text-link" href="/">{t.common.backHome} <span aria-hidden="true">→</span></Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
