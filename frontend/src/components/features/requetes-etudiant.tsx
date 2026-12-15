'use client';

import { useState } from 'react';
import { Circle, CircleCheck, CircleDot, CircleX, Paperclip, Send } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { useBrouillon } from '@/hooks/use-brouillon';
import { cn } from '@/lib/cn';
import { dateAvecAnnee, requetes as initial, typesRequete, type Requete } from '@/lib/data/etudiant';

const libelle = { envoyee: 'Envoyée', en_cours: 'En cours', traitee: 'Traitée', rejetee: 'Rejetée' } as const;
const ton = { envoyee: 'neutre', en_cours: 'cours', traitee: 'ok', rejetee: 'refus' } as const;
const rang = { envoyee: 0, en_cours: 1, traitee: 2, rejetee: 2 } as const;

function Etapes({ statut }: { statut: Requete['statut'] }) {
  const etapes = [
    { nom: 'Envoyée' },
    { nom: 'En cours de traitement' },
    { nom: statut === 'rejetee' ? 'Rejetée' : 'Traitée' },
  ];
  const r = rang[statut];
  return (
    <ol aria-label="Étapes de la requête" className="mt-3 flex flex-col gap-2 sm:flex-row sm:gap-6">
      {etapes.map((e, i) => {
        const fait = i < r || (i === r && (statut === 'traitee' || statut === 'rejetee'));
        const courant = i === r && !fait;
        const Icone = statut === 'rejetee' && i === 2 ? CircleX : fait ? CircleCheck : courant ? CircleDot : Circle;
        return (
          <li key={e.nom} aria-current={courant ? 'step' : undefined} className={cn('flex items-center gap-2', i > r && 'text-discret')}>
            <Icone aria-hidden className={cn('size-5', statut === 'rejetee' && i === 2 ? 'text-danger' : fait ? 'text-ok' : courant ? 'text-info' : '')} />
            <span className={cn(courant || (fait && i === r) ? 'font-semibold' : '')}>{e.nom}</span>
          </li>
        );
      })}
    </ol>
  );
}

const vide = { type: '', objet: '', details: '' };

export function RequetesEtudiant() {
  const [liste, setListe] = useState<Requete[]>(initial);
  const { valeur, maj, heure, effacer } = useBrouillon('issat-requete-brouillon', vide);
  const [erreurs, setErreurs] = useState<Partial<Record<'type' | 'objet' | 'details' | 'piece', string>>>({});
  const [resultat, setResultat] = useState<'envoyee' | 'horsligne' | null>(null);

  function envoyer(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const piece = (ev.currentTarget.elements.namedItem('piece') as HTMLInputElement).files?.[0];
    const e: typeof erreurs = {};
    if (!valeur.type) e.type = 'Choisissez le type de requête.';
    if (!valeur.objet.trim()) e.objet = 'Donnez un objet court à votre requête.';
    if (valeur.details.trim().length < 10) e.details = 'Expliquez votre demande en une ou deux phrases (10 caractères au moins).';
    if (piece && piece.size > 5 * 1024 * 1024) e.piece = 'Ce fichier dépasse 5 Mo. Réduisez-le ou choisissez-en un autre.';
    setErreurs(e);
    setResultat(null);
    if (Object.keys(e).length) return;

    if (!navigator.onLine) {
      setResultat('horsligne'); // le brouillon reste enregistré
      return;
    }
    setListe((l) => [{ id: `n${l.length}`, objet: valeur.objet.trim(), type: valeur.type, date: '2026-12-15', statut: 'envoyee' }, ...l]);
    effacer();
    setResultat('envoyee');
  }

  return (
    <div className="grid gap-10 xl:grid-cols-[1.1fr_1fr] xl:gap-12">
      <section aria-labelledby="suivi">
        <h2 id="suivi" className="mb-3 text-xl md:text-2xl">Suivi de mes requêtes</h2>
        <ul className="space-y-3">
          {liste.map((r) => (
            <li key={r.id} className="rounded-lg border border-ligne bg-surface p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">{r.objet}</p>
                  <p className="text-sm text-discret">{r.type} · déposée le {dateAvecAnnee(r.date)}</p>
                </div>
                <Statut ton={ton[r.statut]}>{libelle[r.statut]}</Statut>
              </div>
              <Etapes statut={r.statut} />
              {r.motif && (
                <p className="mt-3 rounded-md bg-danger-pale px-3 py-2 text-[0.9875rem] text-[#6e1519]">
                  <strong>Motif du refus :</strong> {r.motif}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="nouvelle">
        <h2 id="nouvelle" className="mb-3 text-xl md:text-2xl">Déposer une requête</h2>
        {resultat === 'envoyee' && (
          <Alert ton="succes" titre="Requête envoyée" live="polite" className="mb-4">
            Elle apparaît en haut de votre liste avec le statut « Envoyée ». Vous serez averti à chaque étape.
          </Alert>
        )}
        {resultat === 'horsligne' && (
          <Alert ton="attention" titre="Vous êtes hors connexion" live="assertive" className="mb-4">
            Votre brouillon est gardé sur cet appareil. Appuyez de nouveau sur « Envoyer la requête » quand le réseau est revenu.
          </Alert>
        )}

        <form onSubmit={envoyer} noValidate className="space-y-5 rounded-lg border border-ligne bg-surface p-4 md:p-5">
          <Field id="rq-type" label="Type de requête" required error={erreurs.type}>
            {(p) => (
              <select {...p} value={valeur.type} onChange={(e) => maj({ ...valeur, type: e.target.value })}>
                <option value="" disabled>Choisir un type</option>
                {typesRequete.map((t) => <option key={t}>{t}</option>)}
              </select>
            )}
          </Field>
          <Field id="rq-objet" label="Objet" hint="Une phrase courte, par exemple : « Attestation pour un dossier de bourse »." required error={erreurs.objet}>
            {(p) => <input {...p} type="text" value={valeur.objet} onChange={(e) => maj({ ...valeur, objet: e.target.value })} />}
          </Field>
          <Field id="rq-details" label="Détails" required error={erreurs.details}>
            {(p) => <textarea {...p} rows={5} value={valeur.details} onChange={(e) => maj({ ...valeur, details: e.target.value })} />}
          </Field>
          <Field id="rq-piece" label="Pièce jointe" optional hint="PDF, JPG ou PNG, 5 Mo au maximum." error={erreurs.piece}>
            {(p) => <input {...p} name="piece" type="file" accept=".pdf,.jpg,.jpeg,.png" className={cn(p.className, 'file:mr-3 file:rounded file:border-0 file:bg-bleu-pale file:px-3 file:py-1.5 file:font-semibold file:text-bleu')} />}
          </Field>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button type="submit"><Send aria-hidden className="size-5" /> Envoyer la requête</Button>
            <p aria-live="polite" className="flex items-center gap-1.5 text-sm text-discret">
              <Paperclip aria-hidden className="size-4 opacity-0" />
              {heure ? `Brouillon enregistré à ${heure}` : 'Votre saisie est enregistrée automatiquement.'}
            </p>
          </div>
        </form>
      </section>
    </div>
  );
}
