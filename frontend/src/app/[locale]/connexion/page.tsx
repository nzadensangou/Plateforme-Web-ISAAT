import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { ConnexionForm } from '@/components/features/connexion-form';
import { Alert } from '@/components/ui/alert';
import { buttonClasses } from '@/components/ui/button';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: 'nav' }))('connexion') };
}

const demos = [
  { cle: 'etudiant', href: '/etudiant/tableau-de-bord' },
  { cle: 'enseignant', href: '/enseignant/tableau-de-bord' },
  { cle: 'administration', href: '/administration/tableau-de-bord' },
  { cle: 'alumni', href: '/reseau/offres' },
  { cle: 'entreprise', href: '/reseau/offres' },
] as const;

export default async function Connexion({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('connexion');
  const tn = await getTranslations('nav');

  return (
    <>
      <PageHeader titre={t('titre')} intro={t('intro')} fil={[{ label: tn('connexion') }]} />
      <Conteneur className="grid gap-10 py-8 md:py-12 lg:grid-cols-2 lg:gap-16">
        <section aria-labelledby="form-connexion" className="max-w-md">
          <h2 id="form-connexion" className="mb-5">{t('formTitre')}</h2>
          <ConnexionForm />
          <p className="mt-6 text-discret">
            {t('oublie')}{' '}
            <Link href="/contact" className="lien">{t('oublieLien')}</Link>
          </p>
        </section>

        <section aria-labelledby="demo" className="max-w-md">
          <h2 id="demo">{t('demoTitre')}</h2>
          <Alert ton="attention" titre={t('demoBadge')} className="mt-3">
            {t('demoIntro')}
          </Alert>
          <ul className="mt-4 space-y-2">
            {demos.map((d) => (
              <li key={d.cle}>
                {/* Lien classique : l'espace connecté est une autre partie du site, uniquement en français */}
                <a href={d.href} className={buttonClasses('secondary', 'w-full justify-between')}>
                  <span>{t('entrerComme', { role: t(`roles.${d.cle}`) })}</span>
                  <ArrowRight aria-hidden className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-discret">{t('espaceFrancais')}</p>
        </section>
      </Conteneur>
    </>
  );
}
