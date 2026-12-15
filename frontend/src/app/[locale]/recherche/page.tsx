import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Search, SearchX } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Conteneur } from '@/components/layout/conteneur';
import { PageHeader } from '@/components/layout/page-header';
import { buttonClasses } from '@/components/ui/button';
import { Statut } from '@/components/ui/badge';
import { actualites } from '@/lib/data/actualites';
import { concours } from '@/lib/data/concours';
import { questions } from '@/lib/data/faq';
import { formations } from '@/lib/data/formations';
import { t as tr } from '@/lib/localized';
import { correspond } from '@/lib/texte';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: 'nav' }))('recherche') };
}

type Resultat = { type: 'page' | 'filiere' | 'question' | 'actualite'; titre: string; extrait: string; href: string };

export default async function Recherche({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale } = await params;
  const { q = '' } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations('recherche');
  const tn = await getTranslations('nav');
  const requete = q.trim();

  const index: (Resultat & { corps: string })[] = [
    ...(['formations', 'concours', 'frais', 'ecole', 'actualites', 'faq', 'contact'] as const).map((cle) => ({
      type: 'page' as const,
      titre: tn(cle),
      extrait: t(`pages.${cle}`),
      href: cle === 'ecole' ? '/presentation' : `/${cle}`,
      corps: `${tn(cle)} ${t(`pages.${cle}`)}`,
    })),
    ...formations.map((f) => ({
      type: 'filiere' as const,
      titre: tr(f.nom, locale),
      extrait: tr(f.resume, locale),
      href: `/formations/${f.slug}`,
      corps: [f.nom, f.resume, ...f.matieres, ...f.debouches, ...f.objectifs].map((x) => tr(x, locale)).join(' '),
    })),
    ...questions.map((x) => ({
      type: 'question' as const,
      titre: tr(x.q, locale),
      extrait: tr(x.r, locale),
      href: `/faq#${x.id}`,
      corps: `${tr(x.q, locale)} ${tr(x.r, locale)}`,
    })),
    ...actualites.map((a) => ({
      type: 'actualite' as const,
      titre: tr(a.titre, locale),
      extrait: tr(a.resume, locale),
      href: `/actualites/${a.slug}`,
      corps: [a.titre, a.resume, ...a.corps].map((x) => tr(x, locale)).join(' '),
    })),
    ...concours.pieces.map((p) => ({
      type: 'page' as const,
      titre: tr(p.texte, locale),
      extrait: t('pieceDossier'),
      href: '/concours#dossier',
      corps: tr(p.texte, locale),
    })),
  ];

  const resultats = requete ? index.filter((r) => correspond(`${r.titre} ${r.corps}`, requete)) : [];

  return (
    <>
      <PageHeader titre={t('titre')} fil={[{ label: tn('recherche') }]}>
        <form role="search" action={`/${locale}/recherche`} className="mt-5 max-w-2xl">
          <label htmlFor="q" className="mb-1 block font-semibold">{t('label')}</label>
          <div className="flex gap-2">
            <input
              id="q"
              name="q"
              type="search"
              defaultValue={requete}
              placeholder={t('placeholder')}
              className="min-h-12 w-full rounded-md border border-ligne-forte bg-surface px-3 text-base hover:border-encre"
            />
            <button type="submit" className={buttonClasses('primary', 'min-h-12')}>
              <Search aria-hidden className="size-5" />
              {t('bouton')}
            </button>
          </div>
        </form>
      </PageHeader>

      <Conteneur className="py-8 md:py-12">
        {!requete && (
          <div className="max-w-2xl">
            <p className="text-lg">{t('intro')}</p>
            <p className="mt-4 font-semibold">{t('frequentes')}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {['concours', 'frais', 'dossier', 'génie civil'].map((m) => (
                <li key={m}>
                  <a href={`/${locale}/recherche?q=${encodeURIComponent(m)}`} className={buttonClasses('secondary', 'min-h-11')}>
                    {m}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {requete && resultats.length > 0 && (
          <>
            <p aria-live="polite" className="mb-3 font-semibold">{t('resultats', { n: resultats.length, q: requete })}</p>
            <ol className="max-w-3xl divide-y divide-ligne border-y border-ligne bg-surface">
              {resultats.map((r, i) => (
                <li key={i} className="px-3 py-4 md:px-5">
                  <Statut ton="neutre" sansIcone>{t(`types.${r.type}`)}</Statut>
                  <h2 className="mt-1.5 text-lg">
                    <Link href={r.href} className="lien text-encre">{r.titre}</Link>
                  </h2>
                  <p className="mt-0.5 line-clamp-2 text-discret">{r.extrait}</p>
                </li>
              ))}
            </ol>
          </>
        )}

        {requete && resultats.length === 0 && (
          <div className="max-w-2xl rounded-md border border-ligne bg-surface p-6">
            <p aria-live="polite" className="flex items-center gap-2 font-serif text-xl font-semibold">
              <SearchX aria-hidden className="size-6 text-discret" />
              {t('aucun', { q: requete })}
            </p>
            <p className="mt-2 text-discret">{t('aucunAide')}</p>
            <ul className="mt-4 space-y-1">
              {(
                [
                  ['/formations', 'sugFilieres'],
                  ['/concours', 'sugConcours'],
                  ['/frais', 'sugFrais'],
                  ['/contact', 'sugContact'],
                ] as const
              ).map(([href, cle]) => (
                <li key={href}>
                  <Link href={href} className="lien inline-flex min-h-11 items-center">{t(cle)}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Conteneur>
    </>
  );
}
