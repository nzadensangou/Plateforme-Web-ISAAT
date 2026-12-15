import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { Alert } from '@/components/ui/alert';
import { PhotoPlaceholder } from '@/components/ui/photo-placeholder';
import { formations } from '@/lib/data/formations';
import { t as tr } from '@/lib/localized';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: 'nav' }))('ecole') };
}

export default async function Presentation({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('presentation');
  const tn = await getTranslations('nav');

  return (
    <>
      <PageHeader titre={t('titre')} intro={t('intro')} fil={[{ label: tn('ecole') }]} />
      <Conteneur className="space-y-12 py-8 md:py-12">
        <Alert ton="info" titre={t('exempleTitre')}>
          {t('exempleTexte')}
        </Alert>

        <section aria-labelledby="histoire" className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-12">
          <div className="texte-courant">
            <h2 id="histoire">{t('histoireTitre')}</h2>
            <p className="mt-3">{t('histoire1')}</p>
            <p>{t('histoire2')}</p>
          </div>
          <PhotoPlaceholder legende={t('photoLabo')} />
        </section>

        <section aria-labelledby="directeur" className="grid gap-8 md:grid-cols-[1fr_1.3fr] md:gap-12">
          <PhotoPlaceholder legende={t('photoDirection')} className="order-2 md:order-1" />
          <div className="order-1 md:order-2">
            <h2 id="directeur">{t('directeurTitre')}</h2>
            <div className="texte-courant mt-3 border-l-4 border-orange pl-5 font-serif text-lg">
              <p>{t('directeur1')}</p>
              <p>{t('directeur2')}</p>
            </div>
            <p className="mt-4 font-semibold">{t('directeurSignature')}</p>
          </div>
        </section>

        <section aria-labelledby="departements">
          <h2 id="departements">{t('departementsTitre')}</h2>
          <p className="mt-2 max-w-2xl text-discret">{t('departementsIntro')}</p>
          <ul className="mt-4 divide-y divide-ligne border-y border-ligne bg-surface">
            {formations.map((f) => (
              <li key={f.slug}>
                <Link href={`/formations/${f.slug}`} className="flex min-h-14 items-center justify-between gap-4 px-3 py-3 hover:bg-bleu-pale/60 md:px-5">
                  <span className="font-semibold">{t('departementDe', { nom: tr(f.nom, locale) })}</span>
                  <span className="lien whitespace-nowrap">{t('voirFiliere')}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="vision">
          <h2 id="vision">{t('visionTitre')}</h2>
          <dl className="mt-4 grid gap-6 md:grid-cols-3">
            {(['1', '2', '3'] as const).map((n) => (
              <div key={n} className="border-t-2 border-bleu pt-3">
                <dt className="font-serif text-xl font-semibold">{t(`vision${n}Titre`)}</dt>
                <dd className="mt-1 text-discret">{t(`vision${n}`)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Conteneur>
    </>
  );
}
