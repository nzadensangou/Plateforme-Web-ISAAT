import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { Alert } from '@/components/ui/alert';
import { Tableau, td, th } from '@/components/ui/tableau';
import { concours } from '@/lib/data/concours';
import { formations, fraisInscription } from '@/lib/data/formations';
import { fcfa, t as tr } from '@/lib/localized';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: 'nav' }))('frais') };
}

export default async function Frais({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('frais');
  const tn = await getTranslations('nav');

  return (
    <>
      <PageHeader titre={t('titre')} intro={t('intro')} fil={[{ label: tn('frais') }]} />
      <Conteneur className="space-y-10 py-8 md:py-12">
        <section aria-labelledby="concours-frais">
          <h2 id="concours-frais">{t('concoursTitre')}</h2>
          <p className="mt-2">
            <strong className="font-serif text-2xl text-vert">{fcfa(concours.fraisConcours, locale)}</strong>{' '}
            <span className="text-discret">{t('concoursTexte')}</span>
          </p>
        </section>

        <section aria-labelledby="scolarite">
          <h2 id="scolarite">{t('scolariteTitre')}</h2>

          {/* Ordinateur : tableau */}
          <Tableau legende={t('tableauLegende')} className="mt-4 hidden md:block">
            <thead>
              <tr>
                <th scope="col" className={th}>{t('filiere')}</th>
                <th scope="col" className={`${th} text-right`}>{t('inscription')}</th>
                <th scope="col" className={`${th} text-right`}>{t('scolarite')}</th>
                <th scope="col" className={`${th} text-right`}>{t('total')}</th>
              </tr>
            </thead>
            <tbody>
              {formations.map((f) => (
                <tr key={f.slug}>
                  <th scope="row" className={`${td} font-semibold`}>
                    <Link href={`/formations/${f.slug}`} className="lien">{tr(f.nom, locale)}</Link>
                  </th>
                  <td className={`${td} text-right tabular-nums`}>{fcfa(fraisInscription, locale)}</td>
                  <td className={`${td} text-right tabular-nums`}>{fcfa(f.fraisScolarite, locale)}</td>
                  <td className={`${td} text-right font-semibold tabular-nums`}>{fcfa(fraisInscription + f.fraisScolarite, locale)}</td>
                </tr>
              ))}
            </tbody>
          </Tableau>

          {/* Téléphone : une fiche par filière, lisible sans défilement latéral */}
          <ul className="mt-4 space-y-3 md:hidden">
            {formations.map((f) => (
              <li key={f.slug} className="rounded-md border border-ligne bg-surface p-4">
                <h3 className="text-lg">
                  <Link href={`/formations/${f.slug}`} className="lien text-encre">{tr(f.nom, locale)}</Link>
                </h3>
                <dl className="mt-2 grid grid-cols-[1fr_auto] gap-x-3 gap-y-1">
                  <dt className="text-discret">{t('inscription')}</dt>
                  <dd className="text-right tabular-nums">{fcfa(fraisInscription, locale)}</dd>
                  <dt className="text-discret">{t('scolarite')}</dt>
                  <dd className="text-right tabular-nums">{fcfa(f.fraisScolarite, locale)}</dd>
                  <dt className="border-t border-ligne pt-1 font-semibold">{t('total')}</dt>
                  <dd className="border-t border-ligne pt-1 text-right font-semibold tabular-nums">
                    {fcfa(fraisInscription + f.fraisScolarite, locale)}
                  </dd>
                </dl>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="modalites" className="texte-courant">
          <h2 id="modalites">{t('modalitesTitre')}</h2>
          <p className="mt-3">{t('modalites1')}</p>
          <p>{t('modalites2')}</p>
        </section>

        <Alert ton="info" titre={t('enLigneTitre')}>
          {t('enLigne')}
        </Alert>
      </Conteneur>
    </>
  );
}
