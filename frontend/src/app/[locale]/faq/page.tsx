import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { FaqRecherche } from '@/components/features/faq-recherche';
import { questions } from '@/lib/data/faq';
import { t as tr } from '@/lib/localized';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: 'nav' }))('faq') };
}

export default async function Faq({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('faq');
  const tn = await getTranslations('nav');

  return (
    <>
      <PageHeader titre={t('titre')} intro={t('intro')} fil={[{ label: tn('faq') }]} />
      <Conteneur className="py-8 md:py-12">
        <FaqRecherche items={questions.map((q) => ({ id: q.id, q: tr(q.q, locale), r: tr(q.r, locale) }))} />
      </Conteneur>
    </>
  );
}
