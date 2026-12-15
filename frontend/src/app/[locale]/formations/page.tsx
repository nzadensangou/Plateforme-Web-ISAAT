import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { ButtonLink } from '@/components/ui/button-link';
import { formations } from '@/lib/data/formations';
import { fcfa, t as tr } from '@/lib/localized';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: 'nav' }))('formations') };
}

export default async function Formations({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('formations');
  const tn = await getTranslations('nav');

  return (
    <>
      <PageHeader titre={t('titre')} intro={t('intro')} fil={[{ label: tn('formations') }]} />
      <Conteneur className="py-8 md:py-12">
        <ul className="divide-y divide-ligne border-y border-ligne bg-surface">
          {formations.map((f) => (
            <li key={f.slug}>
              <Link
                href={`/formations/${f.slug}`}
                className="group grid gap-3 px-3 py-5 hover:bg-bleu-pale/60 md:grid-cols-[1fr_auto] md:items-center md:px-5"
              >
                <span>
                  <span className="block font-serif text-2xl font-semibold text-bleu underline-offset-4 group-hover:underline">
                    {tr(f.nom, locale)}
                  </span>
                  <span className="mt-1 block max-w-2xl">{tr(f.resume, locale)}</span>
                  <span className="mt-2 block text-sm text-discret">
                    {t('duree')} · {t('scolarite', { montant: fcfa(f.fraisScolarite, locale) })}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 font-semibold text-bleu">
                  {t('voirFiliere')}
                  <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-discret">{t('aide')}</p>
        <ButtonLink href="/concours" variant="secondary" className="mt-3">
          {t('voirConcours')}
        </ButtonLink>
      </Conteneur>
    </>
  );
}
