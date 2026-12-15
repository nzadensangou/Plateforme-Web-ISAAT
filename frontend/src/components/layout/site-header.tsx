'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { LogIn, Menu, Search, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { ecole } from '@/lib/ecole';
import { cn } from '@/lib/cn';
import { buttonClasses } from '@/components/ui/button';
import { LanguageSwitcher } from './language-switcher';
import { Conteneur } from './conteneur';
import { useLocale } from 'next-intl';
import { t as tr } from '@/lib/localized';

const liens = [
  { href: '/formations', cle: 'formations' },
  { href: '/concours', cle: 'concours' },
  { href: '/frais', cle: 'frais' },
  { href: '/presentation', cle: 'ecole' },
  { href: '/actualites', cle: 'actualites' },
  { href: '/faq', cle: 'faq' },
  { href: '/contact', cle: 'contact' },
] as const;

export function SiteHeader() {
  const t = useTranslations('nav');
  const th = useTranslations('header');
  const locale = useLocale();
  const pathname = usePathname();
  const [ouvert, setOuvert] = useState(false);

  useEffect(() => setOuvert(false), [pathname]);

  const actif = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-40 border-b border-ligne bg-surface">
      {/* Barre utilitaire (ordinateur) */}
      <div className="hidden border-b border-ligne bg-fond md:block">
        <Conteneur className="flex items-center justify-end gap-2">
          <Link
            href="/recherche"
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-[0.9375rem] font-semibold text-bleu underline underline-offset-4 hover:bg-bleu-pale"
          >
            <Search aria-hidden className="size-4" />
            {t('recherche')}
          </Link>
          <LanguageSwitcher />
          <Link href="/connexion" className={buttonClasses('secondary', 'min-h-9 py-1 text-[0.9375rem]')}>
            <LogIn aria-hidden className="size-4" />
            {t('connexion')}
          </Link>
        </Conteneur>
      </div>

      <Conteneur className="flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="flex min-h-11 items-center gap-3">
          <img src="/emblem-issat.png" alt="" width={120} height={118} className="h-11 w-auto" />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-2xl font-bold tracking-wide text-bleu">{ecole.nom}</span>
            <span className="text-[0.8125rem] text-discret">{tr(ecole.descripteur, locale)}</span>
          </span>
        </Link>

        {/* Navigation ordinateur */}
        <nav aria-label={th('principale')} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {liens.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={actif(l.href) ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-11 items-center rounded-md px-3 text-base font-semibold',
                    actif(l.href)
                      ? 'bg-bleu-pale text-bleu underline decoration-2 underline-offset-8'
                      : 'text-encre hover:bg-fond hover:underline hover:underline-offset-8',
                  )}
                >
                  {t(l.cle)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bouton menu (mobile et tablette) */}
        <button
          type="button"
          className={buttonClasses('secondary', 'lg:hidden')}
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          onClick={() => setOuvert((o) => !o)}
        >
          {ouvert ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          {ouvert ? th('fermerMenu') : th('menu')}
        </button>
      </Conteneur>

      {/* Menu mobile : déplié sous l'en-tête, pas de fenêtre flottante */}
      <div id="menu-mobile" hidden={!ouvert} className="border-t border-ligne bg-surface lg:hidden">
        <Conteneur className="py-3">
          <form action={`/${locale}/recherche`} role="search" className="mb-3 flex gap-2">
            <label htmlFor="recherche-mobile" className="sr-only">
              {th('rechercherSite')}
            </label>
            <input
              id="recherche-mobile"
              name="q"
              type="search"
              placeholder={th('placeholderRecherche')}
              className="min-h-11 w-full rounded-md border border-ligne-forte bg-surface px-3 text-base"
            />
            <button type="submit" className={buttonClasses('primary')}>
              <Search aria-hidden className="size-5" />
              <span className="sr-only md:not-sr-only">{t('recherche')}</span>
            </button>
          </form>
          <nav aria-label={th('principale')}>
            <ul>
              {liens.map((l) => (
                <li key={l.href} className="border-b border-ligne last:border-b-0">
                  <Link
                    href={l.href}
                    aria-current={actif(l.href) ? 'page' : undefined}
                    className={cn(
                      'flex min-h-12 items-center px-1 text-lg',
                      actif(l.href) ? 'font-bold text-bleu underline underline-offset-4' : 'font-semibold',
                    )}
                  >
                    {t(l.cle)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <LanguageSwitcher />
            <Link href="/connexion" className={buttonClasses('secondary')}>
              <LogIn aria-hidden className="size-5" />
              {t('connexion')}
            </Link>
          </div>
        </Conteneur>
      </div>
    </header>
  );
}
