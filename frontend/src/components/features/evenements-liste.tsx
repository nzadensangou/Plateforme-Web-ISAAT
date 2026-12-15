'use client';

import { useState } from 'react';
import { CalendarCheck, CalendarPlus, MapPin } from 'lucide-react';
import { Statut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { dateAvecAnnee } from '@/lib/data/etudiant';
import { evenements } from '@/lib/data/reseau';

export function EvenementsListe() {
  const [inscrits, setInscrits] = useState<string[]>(['e3']);
  const basculer = (id: string) => setInscrits((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  return (
    <ul className="max-w-3xl divide-y divide-ligne rounded-md border border-ligne bg-surface">
      {evenements.map((e) => {
        const oui = inscrits.includes(e.id);
        return (
          <li key={e.id} className="px-4 py-4">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-discret">
              <time dateTime={e.date} className="font-semibold text-encre">{dateAvecAnnee(e.date)}</time>
              <Statut ton="neutre" sansIcone>{e.type}</Statut>
            </p>
            <p className="mt-1 font-serif text-xl font-semibold">{e.titre}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[0.9375rem] text-discret"><MapPin aria-hidden className="size-4" /> {e.lieu}</p>
            <p className="mt-2">{e.texte}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button variant={oui ? 'secondary' : 'primary'} aria-pressed={oui} onClick={() => basculer(e.id)}>
                {oui ? <CalendarCheck aria-hidden className="size-5" /> : <CalendarPlus aria-hidden className="size-5" />}
                {oui ? 'Je participe — annuler' : 'Je participe'}
              </Button>
              {oui && <span aria-live="polite" className="font-semibold text-ok">Inscription enregistrée.</span>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
