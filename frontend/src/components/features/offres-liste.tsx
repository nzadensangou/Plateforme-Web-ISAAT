'use client';

import { useState } from 'react';
import { ChevronRight, Mail, MapPin, Plus, SearchX } from 'lucide-react';
import Link from 'next/link';
import { Statut } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import { dateAvecAnnee } from '@/lib/data/etudiant';
import { offres, villes } from '@/lib/data/reseau';
import { correspond } from '@/lib/texte';

const types = ['Tous', 'Stage', 'Emploi', 'Projet de fin d’études'] as const;

export function OffresListe({ deposer }: { deposer?: boolean }) {
  const [type, setType] = useState<(typeof types)[number]>('Tous');
  const [ville, setVille] = useState('');
  const [texte, setTexte] = useState('');

  const visibles = offres.filter(
    (o) => (type === 'Tous' || o.type === type) && (!ville || o.ville === ville) && correspond(`${o.titre} ${o.entreprise} ${o.description}`, texte),
  );
  const reinit = () => { setType('Tous'); setVille(''); setTexte(''); };

  return (
    <div>
      <div className="mb-5 rounded-lg border border-ligne bg-surface p-4">
        <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
          <div>
            <label htmlFor="of-texte" className="mb-1 block font-semibold">Mot-clé</label>
            <input id="of-texte" type="search" value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Ex. : réseau, chantier, web"
              className="min-h-11 w-full rounded-md border border-ligne-forte bg-surface px-3 hover:border-encre" />
          </div>
          <div>
            <label htmlFor="of-ville" className="mb-1 block font-semibold">Ville</label>
            <select id="of-ville" value={ville} onChange={(e) => setVille(e.target.value)}
              className="min-h-11 w-full rounded-md border border-ligne-forte bg-surface px-3 hover:border-encre">
              <option value="">Toutes les villes</option>
              {villes.map((v) => <option key={v}>{v}</option>)}
            </select>
          </div>
        </div>
        <div role="group" aria-label="Type d’offre" className="mt-4 flex flex-wrap gap-2">
          {types.map((t) => (
            <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)}
              className={cn('min-h-11 rounded-md border-2 px-3 font-semibold', type === t ? 'border-bleu bg-bleu text-white' : 'border-bleu bg-surface text-bleu hover:bg-bleu-pale')}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="font-semibold">{visibles.length} offre{visibles.length > 1 ? 's' : ''}</p>
        {deposer && (
          <Link href="/reseau/offres/deposer" className={buttonClasses('primary')}>
            <Plus aria-hidden className="size-5" /> Déposer une offre
          </Link>
        )}
      </div>

      {visibles.length === 0 ? (
        <div className="rounded-md border border-ligne bg-surface p-6">
          <p className="flex items-center gap-2 font-serif text-xl font-semibold"><SearchX aria-hidden className="size-6 text-discret" /> Aucune offre ne correspond à ces critères.</p>
          <p className="mt-1 text-discret">Élargissez votre recherche : choisissez « Toutes les villes » ou « Tous » les types.</p>
          <button type="button" onClick={reinit} className={buttonClasses('secondary', 'mt-4')}>Effacer les filtres</button>
        </div>
      ) : (
        <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
          {visibles.map((o) => (
            <li key={o.id}>
              <details className="group">
                <summary className="flex min-h-20 cursor-pointer list-none items-start gap-3 px-4 py-3 hover:bg-bleu-pale/50 [&::-webkit-details-marker]:hidden">
                  <ChevronRight aria-hidden className="mt-1.5 size-5 shrink-0 text-bleu transition-transform group-open:rotate-90" />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <Statut ton={o.type === 'Emploi' ? 'ok' : o.type === 'Stage' ? 'cours' : 'neutre'} sansIcone>{o.type}</Statut>
                      <span className="flex items-center gap-1 text-sm text-discret"><MapPin aria-hidden className="size-4" /> {o.ville}</span>
                    </span>
                    <span className="mt-1 block text-lg font-semibold">{o.titre}</span>
                    <span className="block text-discret">{o.entreprise} · {o.filiere}</span>
                  </span>
                </summary>
                <div className="pb-4 pl-12 pr-4">
                  <p className="max-w-3xl">{o.description}</p>
                  <p className="mt-2 text-sm text-discret">Publiée le {dateAvecAnnee(o.publiee)} · candidatures jusqu’au {dateAvecAnnee(o.limite)}</p>
                  <a href={`mailto:${o.contact}`} className={buttonClasses('secondary', 'mt-3')}><Mail aria-hidden className="size-5" /> Contacter l’entreprise</a>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
