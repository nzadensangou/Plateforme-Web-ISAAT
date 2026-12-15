import Link from 'next/link';
import { ChevronRight, LogOut } from 'lucide-react';
import { espaces, type Role } from '@/lib/espaces';
import { PageTitre } from './page-titre';

/** Page « Plus » de la barre du bas : tout le reste des services, en grosses lignes tactiles. */
export function PlusPage({ role }: { role: Role }) {
  const cfg = espaces[role];
  return (
    <>
      <PageTitre titre="Tous les services" intro={cfg.titre} />
      <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
        {cfg.items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="flex min-h-14 items-center justify-between gap-3 px-4 py-3 text-lg font-semibold hover:bg-bleu-pale/60">
              {i.label}
              <ChevronRight aria-hidden className="size-5 text-bleu" />
            </Link>
          </li>
        ))}
        <li>
          <a href="/fr/connexion" className="flex min-h-14 items-center gap-3 px-4 py-3 text-lg font-semibold hover:bg-bleu-pale/60">
            <LogOut aria-hidden className="size-5" />
            Déconnexion
          </a>
        </li>
      </ul>
    </>
  );
}
