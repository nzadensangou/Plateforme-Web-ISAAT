import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Download } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { ChecklistDossier } from '@/components/features/checklist-dossier';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button-link';
import { Tableau, td, th } from '@/components/ui/tableau';
import { concours } from '@/lib/data/concours';
import { dateLongue, fcfa, plage, t as tr } from '@/lib/localized';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: 'nav' }))('concours') };
}

export default async function Concours({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('concours');
  const tn = await getTranslations('nav');

  const sections = [
    ['eligibilite', t('eligibilite')],
    ['epreuves', t('epreuves')],
    ['calendrier', t('calendrier')],
    ['centres', t('centres')],
    ['dossier', t('dossier')],
    ['documents', t('documents')],
  ] as const;

  return (
    <>
      <PageHeader
        titre={t('titre', { annee: concours.annee })}
        intro={t('intro')}
        fil={[{ label: tn('concours') }]}
      >
        <p className="mt-3 text-sm text-discret">{t('majLe', { date: dateLongue(concours.miseAJour, locale) })}</p>
      </PageHeader>

      <Conteneur className="grid gap-8 py-8 md:py-12 lg:grid-cols-[14rem_1fr] lg:gap-14">
        <nav aria-label={t('surCettePage')} className="lg:sticky lg:top-32 lg:self-start">
          <p className="text-sm font-bold uppercase tracking-wider text-discret">{t('surCettePage')}</p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 lg:block lg:space-y-0.5">
            {sections.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="lien inline-flex min-h-9 items-center">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-12">
          <section id="eligibilite" aria-labelledby="h-eligibilite">
            <h2 id="h-eligibilite">{t('eligibilite')}</h2>
            <ul className="texte-courant mt-3 space-y-2 border-l-2 border-bleu pl-5">
              {concours.eligibilite.map((e, i) => (
                <li key={i}>{tr(e, locale)}</li>
              ))}
            </ul>
          </section>

          <section id="epreuves" aria-labelledby="h-epreuves">
            <h2 id="h-epreuves">{t('epreuves')}</h2>
            <Tableau legende={t('epreuves')} className="mt-3 max-w-xl">
              <thead>
                <tr>
                  <th scope="col" className={th}>{t('epreuve')}</th>
                  <th scope="col" className={th}>{t('duree')}</th>
                </tr>
              </thead>
              <tbody>
                {concours.epreuves.map((e, i) => (
                  <tr key={i}>
                    <th scope="row" className={`${td} font-semibold`}>{tr(e.nom, locale)}</th>
                    <td className={td}>{e.duree}</td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </section>

          <section id="calendrier" aria-labelledby="h-calendrier">
            <h2 id="h-calendrier">{t('calendrier')}</h2>
            <Tableau legende={t('calendrier')} className="mt-3 max-w-3xl">
              <thead>
                <tr>
                  <th scope="col" className={th}>{t('date')}</th>
                  <th scope="col" className={th}>{t('etape')}</th>
                </tr>
              </thead>
              <tbody>
                {concours.calendrier.map((c, i) => (
                  <tr key={i}>
                    <th scope="row" className={`${td} whitespace-nowrap font-semibold`}>
                      <time dateTime={c.debut}>{plage(c.debut, c.fin, locale)}</time>
                    </th>
                    <td className={td}>{tr(c.etape, locale)}</td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </section>

          <section id="centres" aria-labelledby="h-centres">
            <h2 id="h-centres">{t('centres')}</h2>
            <Tableau legende={t('centres')} className="mt-3 max-w-3xl">
              <thead>
                <tr>
                  <th scope="col" className={th}>{t('ville')}</th>
                  <th scope="col" className={th}>{t('lieu')}</th>
                </tr>
              </thead>
              <tbody>
                {concours.centres.map((c) => (
                  <tr key={c.ville}>
                    <th scope="row" className={`${td} font-semibold`}>{c.ville}</th>
                    <td className={td}>{tr(c.lieu, locale)}</td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </section>

          <section id="dossier" aria-labelledby="h-dossier" className="max-w-3xl">
            <h2 id="h-dossier">{t('dossier')}</h2>
            <p className="mt-2 text-discret">{t('dossierIntro')}</p>
            <div className="mt-3">
              <ChecklistDossier pieces={concours.pieces.map((p) => ({ id: p.id, texte: tr(p.texte, locale) }))} />
            </div>
            <p className="mt-4">
              {t('fraisConcoursTexte', { montant: fcfa(concours.fraisConcours, locale) })}{' '}
              <Link href="/frais" className="lien">{t('voirFrais')}</Link>
            </p>
          </section>

          <section id="documents" aria-labelledby="h-documents" className="max-w-3xl">
            <h2 id="h-documents">{t('documents')}</h2>
            <p className="mt-2 text-discret">{t('documentsIntro')}</p>
            <ul className="mt-3 divide-y divide-ligne rounded-md border border-ligne bg-surface">
              {concours.documents.map((d) => (
                <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                  <span>
                    <span className="block font-semibold">{tr(d.titre, locale)}</span>
                    <span className="text-sm text-discret">PDF · {tr(d.poids, locale)}</span>
                  </span>
                  <Button disabled variant="secondary" aria-describedby="pdf-bientot">
                    <Download aria-hidden className="size-5" />
                    {t('telecharger')}
                  </Button>
                </li>
              ))}
            </ul>
            <p id="pdf-bientot" className="mt-2 text-sm text-discret">{t('pdfBientot')}</p>
          </section>

          <Alert ton="info" titre={t('questionTitre')}>
            <span>{t('questionTexte')} </span>
            <Link href="/faq" className="lien">{t('lienFaq')}</Link>
            {' · '}
            <Link href="/contact" className="lien">{t('lienContact')}</Link>
          </Alert>
          <ButtonLink href="/frais" variant="secondary">{t('voirFrais')}</ButtonLink>
        </div>
      </Conteneur>
    </>
  );
}
