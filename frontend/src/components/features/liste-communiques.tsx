'use client';

import { useState } from 'react';
import { MailOpen } from 'lucide-react';
import { Statut } from '@/components/ui/badge';
import { cn } from '@/lib/cn';
import { communiques as initial, dateAvecAnnee } from '@/lib/data/etudiant';

export function ListeCommuniques() {
  const [lus, setLus] = useState<string[]>(initial.filter((c) => c.lu).map((c) => c.id));
  const [filtre, setFiltre] = useState<'tous' | 'nonlus'>('tous');
  const nonLus = initial.filter((c) => !lus.includes(c.id));
  const visibles = filtre === 'tous' ? initial : nonLus;

  return (
    <div>
      <div role="group" aria-label="Filtrer les communiqués" className="mb-4 flex flex-wrap gap-2">
        {(
          [
            ['tous', `Tous (${initial.length})`],
            ['nonlus', `Non lus (${nonLus.length})`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filtre === id}
            onClick={() => setFiltre(id)}
            className={cn(
              'min-h-11 rounded-md border-2 px-4 font-semibold',
              filtre === id ? 'border-vert bg-vert text-white' : 'border-vert bg-surface text-vert hover:bg-vert-pale',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {visibles.length === 0 ? (
        <div className="rounded-md border border-ligne bg-surface p-6">
          <p className="flex items-center gap-2 font-serif text-xl font-semibold"><MailOpen aria-hidden className="size-6 text-vert" /> Tout est lu.</p>
          <p className="mt-1 text-discret">Vous n’avez aucun communiqué non lu. Les nouveaux apparaîtront ici.</p>
        </div>
      ) : (
        <ul aria-live="polite" className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
          {visibles.map((c) => {
            const lu = lus.includes(c.id);
            return (
              <li key={c.id}>
                <details
                  className="group"
                  onToggle={(e) => {
                    if ((e.currentTarget as HTMLDetailsElement).open && !lu) setLus((l) => [...l, c.id]);
                  }}
                >
                  <summary className="flex min-h-16 cursor-pointer list-none flex-col gap-1 px-4 py-3 hover:bg-vert-pale/50 [&::-webkit-details-marker]:hidden">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-discret">
                      <time dateTime={c.date}>{dateAvecAnnee(c.date)}</time>
                      <Statut ton="neutre" sansIcone>{c.categorie}</Statut>
                      {!lu && <Statut ton="cours">Nouveau</Statut>}
                    </span>
                    <span className={cn('text-lg group-open:underline', lu ? 'font-normal' : 'font-bold')}>{c.titre}</span>
                  </summary>
                  <p className="max-w-3xl px-4 pb-4">{c.corps}</p>
                </details>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
