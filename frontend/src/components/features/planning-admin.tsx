'use client';

import { useMemo, useState } from 'react';
import { CircleCheck, Send, TriangleAlert } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import { creneaux as initial, salles } from '@/lib/data/gestion';

export function PlanningAdmin() {
  const [liste, setListe] = useState(initial);
  const [publie, setPublie] = useState(false);

  const conflits = useMemo(() => {
    const par = new Map<string, string[]>();
    liste.forEach((c) => {
      const cle = `${c.jour}|${c.debut}|${c.salle}`;
      par.set(cle, [...(par.get(cle) ?? []), c.id]);
    });
    return new Set([...par.values()].filter((ids) => ids.length > 1).flat());
  }, [liste]);

  // Deux groupes différents dans la même salle au même moment = conflit. Même cours pour deux groupes = permis.
  const vraisConflits = liste.filter((c) => conflits.has(c.id) && liste.some((o) => o.id !== c.id && o.jour === c.jour && o.debut === c.debut && o.salle === c.salle && o.matiere !== c.matiere));
  const ids = new Set(vraisConflits.map((c) => c.id));
  const paires = vraisConflits.length / 2;

  return (
    <div className="space-y-6">
      <div aria-live="polite">
        {ids.size > 0 ? (
          <Alert ton="erreur" titre={`${paires} conflit de salle à résoudre`}>
            Deux cours ont lieu dans la même salle au même moment (lignes marquées ci-dessous). Changez la salle de l’un des deux pour pouvoir publier.
          </Alert>
        ) : (
          <Alert ton="succes" titre="Aucun conflit de salle">Vous pouvez publier cet emploi du temps.</Alert>
        )}
      </div>
      {publie && <Alert ton="succes" titre="Emploi du temps publié" live="polite">Les étudiants et les enseignants concernés sont prévenus des changements.</Alert>}

      <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
        {liste.map((c) => {
          const conflit = ids.has(c.id);
          return (
            <li key={c.id} className={cn('flex flex-wrap items-center justify-between gap-3 px-4 py-3', conflit && 'bg-danger-pale/60')}>
              <span className="min-w-0">
                <span className="block font-semibold">{c.matiere} <span className="font-normal text-discret">· {c.groupe}</span></span>
                <span className="text-[0.9375rem] text-discret">{c.jour} {c.debut.replace(':', ' h ')} – {c.fin.replace(':', ' h ')} · {c.enseignant}</span>
                {conflit && <span className="mt-1 flex items-center gap-1.5 text-[0.9375rem] font-semibold text-danger"><TriangleAlert aria-hidden className="size-4" /> Salle {c.salle} déjà occupée à ce moment</span>}
              </span>
              <div>
                <label htmlFor={`s-${c.id}`} className="mb-0.5 block text-sm text-discret">Salle</label>
                <select id={`s-${c.id}`} value={c.salle} onChange={(e) => { setListe(liste.map((x) => (x.id === c.id ? { ...x, salle: e.target.value } : x))); setPublie(false); }}
                  className={cn('min-h-11 rounded-md border bg-surface px-3 hover:border-encre', conflit ? 'border-2 border-danger' : 'border-ligne-forte')}>
                  {salles.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center gap-4">
        <Button disabled={ids.size > 0} aria-describedby="aide-plan" onClick={() => setPublie(true)}>
          <Send aria-hidden className="size-5" /> Publier l’emploi du temps
        </Button>
        <p id="aide-plan" className="flex items-center gap-1.5 text-sm text-discret">
          {ids.size > 0 ? 'Publication impossible tant qu’il reste un conflit.' : <><CircleCheck aria-hidden className="size-4 text-ok" /> Prêt à publier.</>}
        </p>
      </div>
    </div>
  );
}
