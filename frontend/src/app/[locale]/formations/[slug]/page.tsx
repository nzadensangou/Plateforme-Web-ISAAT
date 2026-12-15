import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CalendarDays, Clock, Wallet } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { ButtonLink } from '@/components/ui/button-link';
import { formations } from '@/lib/data/formations';
import { dateLongue, fcfa, t as tr } from '@/lib/localized';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => formations.map((f) => ({ locale, slug: f.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const f = formations.find((x) => x.slug === slug);
  return { title: f ? tr(f.nom, locale) : undefined };
}

export default async function Filiere({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const f = formations.find((x) => x.slug === slug);
  if (!f) notFound();
  const t = await getTranslations('formations');
  const tn = await getTranslations('nav');

  const liste = (titre: string, id: string, items: typeof f.objectifs) => (
    <section aria-labelledby={id}>
      <h2 id={id}>{titre}</h2>
      <ul className="texte-courant mt-3 space-y-1.5 border-l-2 border-vert pl-5">
        {items.map((o, i) => (
          <li key={i}>{tr(o, locale)}</li>
        ))}
      </ul>
    </section>
  );

  return (
    <>
      <PageHeader
        titre={tr(f.nom, locale)}
        intro={tr(f.resume, locale)}
        fil={[{ label: tn('formations'), href: '/formations' }, { label: tr(f.nom, locale) }]}
      />
      <Conteneur className="grid gap-10 py-8 md:py-12 lg:grid-cols-[1fr_20rem] lg:gap-14">
        <div className="space-y-10">
          {liste(t('objectifs'), 'objectifs', f.objectifs)}
          {liste(t('matieres'), 'matieres', f.matieres)}
          {liste(t('debouches'), 'debouches', f.debouches)}

          <section aria-labelledby="acces" className="texte-courant">
            <h2 id="acces">{t('acces')}</h2>
            <p className="mt-3">{t('accesTexte')}</p>
            <Link href="/concours#eligibilite" className="lien mt-2 inline-flex min-h-11 items-center">
              {t('voirConditions')}
            </Link>
          </section>
        </div>

        <aside aria-labelledby="enbref" className="self-start rounded-lg border border-ligne bg-surface p-5 lg:sticky lg:top-32">
          <h2 id="enbref" className="text-xl">
            {t('enBref')}
          </h2>
          <dl className="mt-4 space-y-4">
            <div className="flex gap-3">
              <Clock aria-hidden className="mt-1 size-5 shrink-0 text-vert" />
              <div>
                <dt className="text-sm text-discret">{t('dureeLabel')}</dt>
                <dd className="font-semibold">{t('duree')}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Wallet aria-hidden className="mt-1 size-5 shrink-0 text-vert" />
              <div>
                <dt className="text-sm text-discret">{t('scolariteLabel')}</dt>
                <dd className="font-semibold">{fcfa(f.fraisScolarite, locale)}</dd>
                <dd>
                  <Link href="/frais" className="lien inline-flex min-h-9 items-center text-[0.9375rem]">
                    {t('voirFrais')}
                  </Link>
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <CalendarDays aria-hidden className="mt-1 size-5 shrink-0 text-vert" />
              <div>
                <dt className="text-sm text-discret">{t('prochainConcours')}</dt>
                <dd className="font-semibold">
                  <time dateTime="2027-07-20">{dateLongue('2027-07-20', locale)}</time>
                </dd>
              </div>
            </div>
          </dl>
          <ButtonLink href="/concours" className="mt-5 w-full">
            {t('voirConcours')}
          </ButtonLink>
          <Link href="/formations" className="lien mt-3 inline-flex min-h-11 items-center">
            {t('autresFilieres')}
          </Link>
        </aside>
      </Conteneur>
    </>
  );
}
