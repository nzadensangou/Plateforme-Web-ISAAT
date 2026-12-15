import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, CalendarDays, Search } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Conteneur } from '@/components/layout/conteneur';
import { ButtonLink } from '@/components/ui/button-link';
import { buttonClasses } from '@/components/ui/button';
import { PhotoPlaceholder } from '@/components/ui/photo-placeholder';
import { Statut } from '@/components/ui/badge';
import { QuestionItem } from '@/components/features/question-item';
import { actualites } from '@/lib/data/actualites';
import { concours } from '@/lib/data/concours';
import { questions } from '@/lib/data/faq';
import { formations } from '@/lib/data/formations';
import { dateLongue, t as tr } from '@/lib/localized';

export default async function Accueil({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const th = await getTranslations('header');

  const raccourcis = [
    { href: '/formations', titre: t('rFilieres'), texte: t('rFilieresTexte', { n: formations.length }) },
    { href: '/concours', titre: t('rConcours'), texte: t('rConcoursTexte') },
    { href: '/frais', titre: t('rFrais'), texte: t('rFraisTexte') },
  ] as const;

  return (
    <>
      {/* Réponse immédiate à la question n°1 : « quand ? » */}
      <section aria-labelledby="titre-accueil" className="border-b border-ligne bg-surface">
        <Conteneur className="grid gap-8 py-8 md:py-12 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div>
            <h1 id="titre-accueil" className="max-w-xl">
              {t('titre')}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-discret">{t('intro')}</p>

            <form action={`/${locale}/recherche`} role="search" className="mt-6 max-w-xl">
              <label htmlFor="recherche-accueil" className="mb-1 block font-semibold">
                {th('rechercherSite')}
              </label>
              <div className="flex gap-2">
                <input
                  id="recherche-accueil"
                  name="q"
                  type="search"
                  placeholder={th('placeholderRecherche')}
                  className="min-h-12 w-full rounded-md border border-ligne-forte bg-surface px-3 text-base hover:border-encre"
                />
                <button type="submit" className={buttonClasses('primary', 'min-h-12')}>
                  <Search aria-hidden className="size-5" />
                  {th('rechercher')}
                </button>
              </div>
            </form>
          </div>

          <aside
            aria-labelledby="titre-echeance"
            className="self-start rounded-lg border border-ligne border-l-4 border-l-orange bg-fond p-5 md:p-6"
          >
            <p className="text-sm font-bold uppercase tracking-wider text-orange">{t('echeanceLabel')}</p>
            <h2 id="titre-echeance" className="mt-1 text-xl">
              {t('echeanceTitre', { annee: concours.annee })}
            </h2>
            <p className="mt-3 flex items-center gap-2 font-serif text-3xl font-semibold text-bleu">
              <CalendarDays aria-hidden className="size-7 shrink-0" />
              <time dateTime={concours.ouverture}>{dateLongue(concours.ouverture, locale)}</time>
            </p>
            <p className="mt-2">
              {t('echeanceSuite', { date: dateLongue(concours.cloture, locale) })}
            </p>
            <p className="mt-3 text-sm text-discret">{t('majLe', { date: dateLongue(concours.miseAJour, locale) })}</p>
            <ButtonLink href="/concours#calendrier" className="mt-4 w-full sm:w-auto">
              {t('voirCalendrier')}
              <ArrowRight aria-hidden className="size-5" />
            </ButtonLink>
          </aside>
        </Conteneur>
      </section>

      {/* Les trois grandes questions des visiteurs, en liste et non en cartes identiques */}
      <section aria-labelledby="titre-acces" className="py-10 md:py-14">
        <Conteneur>
          <h2 id="titre-acces">{t('accesTitre')}</h2>
          <ul className="mt-5 divide-y divide-ligne border-y border-ligne bg-surface">
            {raccourcis.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group flex min-h-20 items-center justify-between gap-4 px-3 py-4 hover:bg-bleu-pale/60 md:px-5"
                >
                  <span>
                    <span className="block font-serif text-xl font-semibold text-bleu underline-offset-4 group-hover:underline">
                      {r.titre}
                    </span>
                    <span className="mt-0.5 block text-discret">{r.texte}</span>
                  </span>
                  <ArrowRight aria-hidden className="size-6 shrink-0 text-bleu transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Conteneur>
      </section>

      <section aria-labelledby="titre-actus" className="pb-10 md:pb-14">
        <Conteneur className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="titre-actus">{t('actusTitre')}</h2>
              <Link href="/actualites" className="lien inline-flex min-h-11 items-center whitespace-nowrap">
                {t('toutesActus')}
              </Link>
            </div>
            <ol className="mt-4 divide-y divide-ligne border-y border-ligne">
              {actualites.slice(0, 3).map((a) => (
                <li key={a.slug} className="py-4">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-discret">
                    <time dateTime={a.date}>{dateLongue(a.date, locale)}</time>
                    <Statut ton="neutre" sansIcone>{tr(a.categorie, locale)}</Statut>
                  </p>
                  <h3 className="mt-1.5 text-xl">
                    <Link href={`/actualites/${a.slug}`} className="lien text-encre">
                      {tr(a.titre, locale)}
                    </Link>
                  </h3>
                  <p className="mt-1 text-discret">{tr(a.resume, locale)}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2>{t('faqTitre')}</h2>
            <div className="mt-4 border-y border-ligne bg-surface px-3">
              {questions.slice(0, 4).map((q) => (
                <QuestionItem key={q.id} q={tr(q.q, locale)} r={tr(q.r, locale)} />
              ))}
            </div>
            <Link href="/faq" className="lien mt-3 inline-flex min-h-11 items-center">
              {t('toutesQuestions')}
            </Link>
          </div>
        </Conteneur>
      </section>

      <section aria-labelledby="titre-ecole" className="border-t border-ligne bg-surface py-10 md:py-14">
        <Conteneur className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="texte-courant">
            <h2 id="titre-ecole">{t('ecoleTitre')}</h2>
            <p className="mt-3">{t('ecoleTexte')}</p>
            <ButtonLink href="/presentation" variant="secondary" className="mt-5">
              {t('decouvrirEcole')}
            </ButtonLink>
          </div>
          <PhotoPlaceholder legende={t('photoBatiment')} />
        </Conteneur>
      </section>
    </>
  );
}
