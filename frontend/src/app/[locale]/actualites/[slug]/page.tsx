import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { Statut } from '@/components/ui/badge';
import { actualites } from '@/lib/data/actualites';
import { dateLongue, t as tr } from '@/lib/localized';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => actualites.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = actualites.find((x) => x.slug === slug);
  return { title: a ? tr(a.titre, locale) : undefined };
}

export default async function Article({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const a = actualites.find((x) => x.slug === slug);
  if (!a) notFound();
  const t = await getTranslations('actualites');
  const tn = await getTranslations('nav');

  return (
    <>
      <PageHeader
        titre={tr(a.titre, locale)}
        fil={[{ label: tn('actualites'), href: '/actualites' }, { label: tr(a.titre, locale) }]}
      >
        <p className="mt-3 flex flex-wrap items-center gap-3 text-discret">
          <time dateTime={a.date}>{t('publieLe', { date: dateLongue(a.date, locale) })}</time>
          <Statut ton="neutre" sansIcone>{tr(a.categorie, locale)}</Statut>
        </p>
      </PageHeader>
      <Conteneur className="py-8 md:py-12">
        <article className="texte-courant text-lg">
          {a.corps.map((p, i) => (
            <p key={i}>{tr(p, locale)}</p>
          ))}
        </article>
        <Link href="/actualites" className="lien mt-8 inline-flex min-h-11 items-center gap-2">
          <ArrowLeft aria-hidden className="size-4" />
          {t('retour')}
        </Link>
      </Conteneur>
    </>
  );
}
