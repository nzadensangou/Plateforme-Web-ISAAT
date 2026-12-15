import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { ContactForm } from '@/components/features/contact-form';
import { PhotoPlaceholder } from '@/components/ui/photo-placeholder';
import { ecole } from '@/lib/ecole';
import { t as tr } from '@/lib/localized';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: 'nav' }))('contact') };
}

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const tn = await getTranslations('nav');

  return (
    <>
      <PageHeader titre={t('titre')} intro={t('intro')} fil={[{ label: tn('contact') }]} />
      <Conteneur className="grid gap-10 py-8 md:py-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <section aria-labelledby="formulaire">
          <h2 id="formulaire" className="mb-5">{t('formTitre')}</h2>
          <ContactForm />
        </section>

        <section aria-labelledby="coordonnees" className="space-y-6">
          <h2 id="coordonnees">{t('coordonnees')}</h2>
          <address className="space-y-4 not-italic">
            <p className="flex gap-3">
              <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-vert" />
              <span><span className="block font-semibold">{t('adresse')}</span>{ecole.adresse}</span>
            </p>
            <p className="flex gap-3">
              <Phone aria-hidden className="mt-1 size-5 shrink-0 text-vert" />
              <span>
                <span className="block font-semibold">{t('telephoneLabel')}</span>
                <a className="lien" href={`tel:${ecole.telephone.replace(/\s/g, '')}`}>{ecole.telephone}</a>
              </span>
            </p>
            <p className="flex gap-3">
              <Mail aria-hidden className="mt-1 size-5 shrink-0 text-vert" />
              <span>
                <span className="block font-semibold">{t('emailLabel')}</span>
                <a className="lien" href={`mailto:${ecole.email}`}>{ecole.email}</a>
              </span>
            </p>
            <p className="flex gap-3">
              <Clock aria-hidden className="mt-1 size-5 shrink-0 text-vert" />
              <span><span className="block font-semibold">{t('horaires')}</span>{tr(ecole.horaires, locale)}</span>
            </p>
          </address>
          <PhotoPlaceholder legende={t('plan', { ville: ecole.ville })} />
          <p className="text-discret">
            {t('avantEcrire')}{' '}
            <Link href="/faq" className="lien">{t('lienFaq')}</Link>
          </p>
        </section>
      </Conteneur>
    </>
  );
}
