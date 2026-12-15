'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCheck, Lock, Undo2 } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { ConfirmInline } from '@/components/espaces/confirm-inline';
import { cn } from '@/lib/cn';
import { classe4GI, estAnomalie, soumissions, statistiques } from '@/lib/data/gestion';
import { fmt, dateAvecAnnee } from '@/lib/data/etudiant';

export function ValidationDetail({ id }: { id: string }) {
  const s = soumissions.find((x) => x.id === id)!;
  const st = statistiques(s.notes);
  const [etat, setEtat] = useState<'attente' | 'validee' | 'renvoyee'>(s.statut);
  const [mode, setMode] = useState<null | 'valider' | 'renvoyer'>(null);
  const [motif, setMotif] = useState('');
  const [erreur, setErreur] = useState('');
  const anomalies = s.notes.map((n) => estAnomalie(n, st.moyenne));
  const nbAnomalies = anomalies.filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-ligne bg-surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm text-discret">{s.type} · {s.classe} · {s.enseignant}</p>
            <p className="font-serif text-2xl font-semibold">{s.matiere}</p>
            <p className="text-[0.9375rem] text-discret">Soumis le {dateAvecAnnee(s.soumisLe)}</p>
          </div>
          {etat === 'attente' && <Statut ton="attente">En attente de validation</Statut>}
          {etat === 'validee' && <Statut ton="verrou">Validée — verrouillée</Statut>}
          {etat === 'renvoyee' && <Statut ton="refus">Renvoyée à l’enseignant</Statut>}
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-ligne pt-4 sm:grid-cols-4">
          <div><dt className="text-sm text-discret">Moyenne</dt><dd className="font-serif text-2xl font-semibold text-vert">{fmt(st.moyenne)}</dd></div>
          <div><dt className="text-sm text-discret">Plus basse</dt><dd className="font-serif text-2xl font-semibold">{fmt(st.min)}</dd></div>
          <div><dt className="text-sm text-discret">Plus haute</dt><dd className="font-serif text-2xl font-semibold">{fmt(st.max)}</dd></div>
          <div><dt className="text-sm text-discret">Absents</dt><dd className="font-serif text-2xl font-semibold">{st.absents}</dd></div>
        </dl>
      </div>

      {nbAnomalies > 0 && etat === 'attente' && (
        <Alert ton="attention" titre={`${nbAnomalies} note${nbAnomalies > 1 ? 's' : ''} à vérifier`}>
          Une note très éloignée de la moyenne de la classe (7 points ou plus) est signalée. Contrôlez-la avant de valider, ou renvoyez le lot à l’enseignant.
        </Alert>
      )}

      <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
        {s.notes.map((n, i) => (
          <li key={i} className={cn('flex flex-wrap items-center justify-between gap-3 px-4 py-2.5', anomalies[i] && 'bg-ocre-pale/60')}>
            <span>
              <span className="block font-semibold">{classe4GI[i].nom}</span>
              <span className="text-sm text-discret">{classe4GI[i].matricule}</span>
            </span>
            <span className="flex items-center gap-3">
              {anomalies[i] && <Statut ton="attente">Écart important avec la moyenne</Statut>}
              <span className="w-20 text-right font-serif text-xl font-semibold tabular-nums">{n === null ? 'Absent' : fmt(n)}</span>
            </span>
          </li>
        ))}
      </ul>

      {etat === 'attente' && mode === null && (
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setMode('valider')}><CheckCheck aria-hidden className="size-5" /> Valider les notes</Button>
          <Button variant="secondary" onClick={() => setMode('renvoyer')}><Undo2 aria-hidden className="size-5" /> Renvoyer à l’enseignant</Button>
        </div>
      )}

      {etat === 'attente' && mode === 'valider' && (
        <ConfirmInline titre="Valider ces notes ?" confirmer="Oui, valider et verrouiller" onConfirm={() => { setEtat('validee'); setMode(null); }} onCancel={() => setMode(null)}>
          <p><strong>{s.type} — {s.matiere} ({s.classe})</strong>, {st.effectif} étudiants. Une fois validées, les notes sont <strong>publiées aux étudiants et verrouillées</strong> : toute correction passera par une demande motivée.</p>
        </ConfirmInline>
      )}

      {etat === 'attente' && mode === 'renvoyer' && (
        <div className="rounded-lg border border-ligne bg-surface p-4">
          <Field id="motif" label="Motif du renvoi" hint="L’enseignant verra ce message et pourra corriger puis soumettre à nouveau." required error={erreur}>
            {(p) => <textarea {...p} rows={3} value={motif} onChange={(e) => setMotif(e.target.value)} />}
          </Field>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button onClick={() => { if (motif.trim().length < 10) { setErreur('Expliquez le problème en une phrase (10 caractères au moins).'); return; } setEtat('renvoyee'); setMode(null); setErreur(''); }}>Renvoyer</Button>
            <Button variant="secondary" onClick={() => { setMode(null); setErreur(''); }}>Annuler</Button>
          </div>
        </div>
      )}

      {etat === 'validee' && (
        <Alert ton="succes" titre="Notes validées et verrouillées" live="polite">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Lock aria-hidden className="size-4" /> Les étudiants peuvent maintenant les consulter.
            <Link href="/administration/historique-note" className="lien">Voir l’historique d’une note</Link>
          </span>
        </Alert>
      )}
      {etat === 'renvoyee' && (
        <Alert ton="info" titre="Lot renvoyé" live="polite">L’enseignant est prévenu avec votre motif : « {motif} ».</Alert>
      )}
    </div>
  );
}
