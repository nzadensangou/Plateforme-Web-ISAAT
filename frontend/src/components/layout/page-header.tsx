import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Conteneur } from './conteneur';

type Miette = { label: string; href?: string };

/** Titre de page + fil d'Ariane : on sait toujours où l'on est et comment revenir. */
export async function PageHeader({
  titre,
  intro,
  fil = [],
  children,
}: {
  titre: string;
  intro?: string;
  fil?: Miette[];
  children?: ReactNode;
}) {
  const t = await getTranslations('common');
  const chemin: Miette[] = [{ label: t('accueil'), href: '/' }, ...fil];

  return (
    <div className="border-b border-ligne bg-surface">
      <Conteneur className="py-6 md:py-9">
        {fil.length > 0 && (
          <nav aria-label={t('filAriane')} className="mb-3">
            <ol className="flex flex-wrap items-center gap-x-1 gap-y-0.5 text-[0.9375rem]">
              {chemin.map((m, i) => (
                <li key={i} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight aria-hidden className="size-4 text-discret" />}
                  {m.href ? (
                    <Link href={m.href} className="lien inline-flex min-h-8 items-center">
                      {m.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-semibold">
                      {m.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-3xl">{titre}</h1>
        {intro && <p className="mt-3 max-w-2xl text-lg text-discret">{intro}</p>}
        {children}
      </Conteneur>
    </div>
  );
}
