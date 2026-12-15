'use client';

import { useState } from 'react';
import { Lock, Send } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Tableau, td, th } from '@/components/ui/tableau';
import { historiqueNote } from '@/lib/data/gestion';

export function HistoriqueNote() {
  const [lignes, setLignes] = useState(historiqueNote);
  const [errs, setErrs] = useState<{ valeur?: string; motif?: string }>({});
  const [ok, setOk] = useState(false);

  function demander(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const valeur = String(f.get('valeur') ?? '').trim().replace(',', '.');
    const motif = String(f.get('motif') ?? '').trim();
    const e: typeof errs = {};
    const n = Number(valeur);
    if (!valeur || Number.isNaN(n) || n < 0 || n > 20) e.valeur = 'Indiquez la nouvelle note, entre 0 et 20.';
    if (motif.length < 20) e.motif = 'Une correction doit être motivée : expliquez-la en une ou deux phrases (20 caractères au moins).';
    setErrs(e);
    if (Object.keys(e).length) return;
    setLignes((l) => [...l, { quand: '15 déc. 2026 · 09 h 41', qui: 'Mme Solange Eyenga (administration)', action: `Demande de correction : « ${motif} »`, avant: '11', apres: `${String(n).replace('.', ',')} (en attente de décision)` }]);
    setOk(true);
    ev.currentTarget.reset();
  }

  return (
    <div className="space-y-10">
      <div className="rounded-lg border border-ligne bg-surface p-5">
        <p className="text-sm text-discret">Contrôle continu · Niveau 4 · Réseaux</p>
        <p className="font-serif text-2xl font-semibold">Aïcha Mballa — 11 /20</p>
        <p className="mt-2"><Statut ton="verrou"><Lock aria-hidden className="hidden" />Validée — verrouillée</Statut></p>
      </div>

      <section aria-labelledby="histo">
        <h2 id="histo" className="mb-3 text-xl md:text-2xl">Historique des modifications</h2>
        <Tableau legende="Historique de la note : qui, quand, avant, après" className="hidden md:block">
          <thead>
            <tr>
              <th scope="col" className={th}>Quand</th><th scope="col" className={th}>Qui</th><th scope="col" className={th}>Action</th>
              <th scope="col" className={th}>Avant</th><th scope="col" className={th}>Après</th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((l, i) => (
              <tr key={i}>
                <th scope="row" className={`${td} whitespace-nowrap font-semibold`}>{l.quand}</th>
                <td className={td}>{l.qui}</td><td className={td}>{l.action}</td><td className={td}>{l.avant}</td><td className={td}>{l.apres}</td>
              </tr>
            ))}
          </tbody>
        </Tableau>
        <ol className="space-y-2 md:hidden">
          {lignes.map((l, i) => (
            <li key={i} className="rounded-md border border-ligne bg-surface p-3">
              <p className="font-semibold">{l.quand}</p>
              <p className="text-[0.9375rem] text-discret">{l.qui}</p>
              <p className="mt-1">{l.action}</p>
              <p className="mt-1 text-[0.9375rem]">{l.avant} → <strong>{l.apres}</strong></p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-discret">Chaque saisie, validation ou correction est enregistrée avec son auteur, la date, l’ancienne et la nouvelle valeur. Cet historique ne peut pas être modifié.</p>
      </section>

      <section aria-labelledby="corr" className="max-w-xl">
        <h2 id="corr" className="mb-1 text-xl md:text-2xl">Demander une correction</h2>
        <p className="mb-4 text-discret">La note est verrouillée. Toute correction passe par une demande motivée, examinée avant d’être appliquée.</p>
        {ok && <Alert ton="succes" titre="Demande enregistrée" live="polite" className="mb-4">Elle apparaît dans l’historique ci-dessus, en attente de décision.</Alert>}
        <form onSubmit={demander} noValidate className="space-y-5 rounded-lg border border-ligne bg-surface p-4 md:p-5">
          <Field id="valeur" label="Nouvelle note proposée" hint="Sur 20, virgule ou point." required error={errs.valeur}>
            {(p) => <input {...p} name="valeur" type="text" inputMode="decimal" className={`${p.className} max-w-32`} />}
          </Field>
          <Field id="motif" label="Motif de la correction" required error={errs.motif}>
            {(p) => <textarea {...p} name="motif" rows={4} />}
          </Field>
          <Button type="submit"><Send aria-hidden className="size-5" /> Envoyer la demande</Button>
        </form>
      </section>
    </div>
  );
}
