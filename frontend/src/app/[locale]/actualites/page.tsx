import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { Statut } from '@/components/ui/badge';
import { actualites } from '@/lib/data/actualites';
import { dateLongue, t as tr } from '@/lib/localized';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: 'nav' }))('actualites') };
}

export default async function Actualites({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('actualites');
  const tn = await getTranslations('nav');

  return (
    <>
      <PageHeader titre={t('titre')} intro={t('intro')} fil={[{ label: tn('actualites') }]} />
      <Conteneur className="py-8 md:py-12">
        <ol className="max-w-3xl divide-y divide-ligne border-y border-ligne bg-surface">
          {actualites.map((a) => (
            <li key={a.slug} className="px-3 py-5 md:px-5">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-discret">
                <time dateTime={a.date}>{dateLongue(a.date, locale)}</time>
                <Statut ton="neutre" sansIcone>{tr(a.categorie, locale)}</Statut>
              </p>
              <h2 className="mt-2 text-xl">
                <Link href={`/actualites/${a.slug}`} className="lien text-encre">
                  {tr(a.titre, locale)}
                </Link>
              </h2>
              <p className="mt-1 text-discret">{tr(a.resume, locale)}</p>
            </li>
          ))}
        </ol>
      </Conteneur>
    </>
  );
}
