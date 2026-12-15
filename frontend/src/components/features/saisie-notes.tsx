'use client';

import { useRef, useState } from 'react';
import { CircleCheck, Save, Send } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ConfirmInline } from '@/components/espaces/confirm-inline';
import { useBrouillon } from '@/hooks/use-brouillon';
import { cn } from '@/lib/cn';
import { fmt } from '@/lib/data/etudiant';
import { classe4GI } from '@/lib/data/gestion';

type Etat = { notes: Record<string, string>; absents: string[] };
const vide: Etat = { notes: {}, absents: [] };

function lire(brut: string): number | null | 'invalide' {
  const t = brut.trim().replace(',', '.');
  if (t === '') return null;
  const n = Number(t);
  if (Number.isNaN(n) || n < 0 || n > 20) return 'invalide';
  return n;
}

export function SaisieNotes() {
  const { valeur, maj, heure, effacer } = useBrouillon<Etat>('issat-saisie-e1', vide);
  const [confirmer, setConfirmer] = useState(false);
  const [soumise, setSoumise] = useState(false);
  const liste = useRef<HTMLUListElement>(null);

  const lignes = classe4GI.map((e) => {
    const absent = valeur.absents.includes(e.matricule);
    const brut = valeur.notes[e.matricule] ?? '';
    const lu = absent ? null : lire(brut);
    return { ...e, absent, brut, lu, erreur: lu === 'invalide' };
  });
  const saisies = lignes.filter((l) => l.absent || (l.lu !== null && l.lu !== 'invalide'));
  const manquantes = lignes.length - saisies.length;
  const erreurs = lignes.filter((l) => l.erreur).length;
  const vraies = lignes.filter((l) => !l.absent && typeof l.lu === 'number').map((l) => l.lu as number);
  const moyenne = vraies.length ? vraies.reduce((s, n) => s + n, 0) / vraies.length : null;
  const pret = manquantes === 0 && erreurs === 0;

  function suivant(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const champs = Array.from(liste.current?.querySelectorAll<HTMLInputElement>('input[type="text"]:not(:disabled)') ?? []);
    const i = champs.indexOf(e.currentTarget);
    (champs[i + 1] ?? champs[i]).focus();
  }

  if (soumise) {
    return (
      <div className="max-w-2xl space-y-4">
        <Alert ton="succes" titre="Notes soumises à l’administration" live="polite">
          Les notes du contrôle continu de Bases de données avancées (niveau 4) sont envoyées. Vous ne pouvez plus les modifier ; l’administration va les valider.
        </Alert>
        <p><Statut ton="attente">En attente de validation</Statut></p>
        <a href="/enseignant/tableau-de-bord" className="lien inline-flex min-h-11 items-center">Retour au tableau de bord</a>
      </div>
    );
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr] xl:gap-12">
      <section aria-labelledby="liste-notes">
        <h2 id="liste-notes" className="mb-1 text-xl md:text-2xl">Contrôle continu — Bases de données avancées</h2>
        <p className="mb-4 text-discret">Génie informatique, niveau 4 · {classe4GI.length} étudiants. Notes sur 20, virgule ou point. <kbd className="rounded border border-ligne-forte bg-surface px-1.5 text-sm">Entrée</kbd> passe à l’étudiant suivant.</p>

        <ul ref={liste} className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
          {lignes.map((l) => (
            <li key={l.matricule} className={cn('px-3 py-2.5 md:px-4', l.erreur && 'bg-danger-pale/50')}>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <div className="min-w-0">
                  <label htmlFor={`n-${l.matricule}`} className="block font-semibold">{l.nom}</label>
                  <span className="text-sm text-discret">{l.matricule}</span>
                </div>
                <div className="flex items-center gap-3">
                  <label className="flex min-h-11 cursor-pointer items-center gap-2 text-[0.9375rem]">
                    <input type="checkbox" className="size-5 accent-bleu" checked={l.absent}
                      onChange={(e) => maj({ notes: { ...valeur.notes, [l.matricule]: '' }, absents: e.target.checked ? [...valeur.absents, l.matricule] : valeur.absents.filter((m) => m !== l.matricule) })} />
                    Absent
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id={`n-${l.matricule}`}
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      disabled={l.absent}
                      value={l.absent ? '' : l.brut}
                      aria-invalid={l.erreur || undefined}
                      aria-describedby={l.erreur ? `e-${l.matricule}` : undefined}
                      onKeyDown={suivant}
                      onChange={(e) => maj({ ...valeur, notes: { ...valeur.notes, [l.matricule]: e.target.value } })}
                      className={cn('min-h-11 w-24 rounded-md border bg-surface px-3 text-right text-lg tabular-nums hover:border-encre disabled:bg-[#efebe3]', l.erreur ? 'border-2 border-danger' : 'border-ligne-forte')}
                    />
                    <span className="text-discret">/20</span>
                  </div>
                </div>
              </div>
              {l.erreur && <p id={`e-${l.matricule}`} className="mt-1 text-[0.9375rem] font-semibold text-danger">Une note est comprise entre 0 et 20. Exemple : 13,5.</p>}
            </li>
          ))}
        </ul>
      </section>

      <aside aria-labelledby="recap" className="self-start rounded-lg border border-ligne bg-surface p-5 xl:sticky xl:top-32">
        <h2 id="recap" className="text-xl">Récapitulatif</h2>
        <dl className="mt-3 space-y-2">
          <div className="flex justify-between gap-4"><dt className="text-discret">Notes saisies</dt><dd className="font-semibold">{saisies.length} sur {lignes.length}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-discret">Moyenne de la classe</dt><dd className="font-semibold">{moyenne !== null ? fmt(Math.round(moyenne * 100) / 100) : '—'}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-discret">Plus basse / plus haute</dt><dd className="font-semibold">{vraies.length ? `${fmt(Math.min(...vraies))} / ${fmt(Math.max(...vraies))}` : '—'}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-discret">Absents</dt><dd className="font-semibold">{lignes.filter((l) => l.absent).length}</dd></div>
        </dl>
        <p aria-live="polite" className="mt-4 flex items-center gap-1.5 text-sm text-discret">
          <Save aria-hidden className="size-4" />
          {heure ? `Brouillon enregistré à ${heure}` : 'Enregistrement automatique à chaque saisie.'}
        </p>

        <div className="mt-4 border-t border-ligne pt-4">
          {confirmer ? (
            <ConfirmInline
              titre="Soumettre ces notes ?"
              confirmer="Oui, soumettre"
              onConfirm={() => { effacer(); setSoumise(true); }}
              onCancel={() => setConfirmer(false)}
            >
              <p><strong>Contrôle continu — Bases de données avancées (niveau 4)</strong>, {lignes.length} étudiants, moyenne {moyenne !== null ? fmt(Math.round(moyenne * 100) / 100) : '—'}. Vous ne pourrez plus les modifier ensuite : l’administration les validera.</p>
            </ConfirmInline>
          ) : (
            <>
              <Button disabled={!pret} aria-describedby="aide-soumission" onClick={() => setConfirmer(true)} className="w-full">
                <Send aria-hidden className="size-5" /> Soumettre à l’administration
              </Button>
              <p id="aide-soumission" className="mt-2 flex items-start gap-1.5 text-sm text-discret">
                {pret ? <><CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-ok" /> Toutes les notes sont saisies : vous pouvez soumettre.</>
                  : erreurs > 0 ? `${erreurs} note${erreurs > 1 ? 's sont' : ' est'} à corriger avant de soumettre.`
                  : `Il reste ${manquantes} note${manquantes > 1 ? 's' : ''} à saisir (ou à marquer absent).`}
              </p>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
