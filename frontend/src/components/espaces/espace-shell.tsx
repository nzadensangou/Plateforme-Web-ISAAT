import type { ReactNode } from 'react';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { espaces, type Role } from '@/lib/espaces';
import { buttonClasses } from '@/components/ui/button';
import { NavLink } from './nav-link';
import { OfflineBanner } from './offline-banner';

/**
 * Gabarit des espaces connectés :
 * - ordinateur : menu à gauche, toujours visible ;
 * - téléphone : barre du bas (5 entrées au plus), pouce à portée.
 */
export function EspaceShell({ role, children }: { role: Role; children: ReactNode }) {
  const cfg = espaces[role];
  const surMobile = cfg.items.length > 5 ? cfg.items.filter((i) => i.mobile).slice(0, 4) : cfg.items;
  const aPlus = cfg.items.length > 5;

  return (
    <div className="min-h-screen bg-fond">
      <a href="#contenu" className="skip-link">Aller au contenu</a>

      <header className="sticky top-0 z-40 border-b border-ligne bg-surface">
        <div className="flex min-h-14 items-center justify-between gap-3 px-4 md:px-6">
          <a href="/fr" className="flex min-h-11 items-baseline gap-2">
            <img src="/emblem-issat.png" alt="" width={120} height={118} className="size-8 self-center" />
            <span className="font-serif text-xl font-bold tracking-wide text-bleu">ISSAT</span>
            <span className="hidden text-sm text-discret sm:inline">· {cfg.titre}</span>
          </a>
          <div className="flex items-center gap-3">
            <div className="hidden text-right leading-tight sm:block">
              <p className="text-[0.9375rem] font-semibold">{cfg.utilisateur.nom}</p>
              <p className="text-sm text-discret">{cfg.utilisateur.detail}</p>
            </div>
            <a href="/fr/connexion" className={buttonClasses('secondary', 'min-h-10 px-3 py-1 text-[0.9375rem]')}>
              <LogOut aria-hidden className="size-4" />
              Déconnexion
            </a>
          </div>
        </div>
        <p className="border-t border-[#e0c37a] bg-ocre-pale px-4 py-1 text-sm text-ocre-texte md:px-6">
          <strong>Démonstration</strong> — les noms, notes et dates de cet espace sont fictifs.
        </p>
      </header>

      <OfflineBanner />

      <div className="mx-auto flex max-w-[88rem]">
        <nav aria-label={`Navigation — ${cfg.titre}`} className="sticky top-[5.25rem] hidden h-[calc(100vh-5.25rem)] w-64 shrink-0 overflow-y-auto border-r border-ligne bg-surface p-4 md:block">
          <ul className="space-y-1">
            {cfg.items.map((i) => (
              <li key={i.href}>
                <NavLink {...i} variante="lateral" />
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-ligne pt-4">
            <a href="/fr" className="lien inline-flex min-h-11 items-center text-[0.9375rem]">
              Retour au site public
            </a>
          </div>
        </nav>

        <main id="contenu" tabIndex={-1} className="min-w-0 flex-1 px-4 pb-28 pt-6 outline-none md:px-8 md:pb-12 md:pt-8">
          {children}
        </main>
      </div>

      <nav aria-label={`Navigation — ${cfg.titre}`} className="fixed inset-x-0 bottom-0 z-40 border-t border-ligne bg-surface md:hidden">
        <ul className="grid" style={{ gridTemplateColumns: `repeat(${surMobile.length + (aPlus ? 1 : 0)}, minmax(0, 1fr))` }}>
          {surMobile.map((i) => (
            <li key={i.href}>
              <NavLink {...i} variante="bas" />
            </li>
          ))}
          {aPlus && (
            <li>
              <NavLink href={`${cfg.base}/plus`} label="Plus" icone="plus" variante="bas" />
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}
