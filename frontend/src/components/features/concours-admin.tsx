'use client';

import { useState } from 'react';
import { ExternalLink, Send } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { ConfirmInline } from '@/components/espaces/confirm-inline';
import { concours } from '@/lib/data/concours';

const etapes = concours.calendrier.map((c) => ({ etape: c.etape.fr, debut: c.debut, fin: c.fin ?? '' }));

export function ConcoursAdmin() {
  const [dates, setDates] = useState(etapes);
  const [frais, setFrais] = useState(String(concours.fraisConcours));
  const [modifie, setModifie] = useState(false);
  const [confirmer, setConfirmer] = useState(false);
  const [publie, setPublie] = useState(false);
  const [errs, setErrs] = useState<string[]>([]);

  const touche = () => { setModifie(true); setPublie(false); };

  function verifier() {
    const e: string[] = [];
    if (dates[1].debut <= dates[0].debut) e.push('La clôture des dossiers doit être après leur ouverture.');
    if (dates[3].debut <= dates[1].debut) e.push('Les épreuves doivent avoir lieu après la clôture des dossiers.');
    if (dates[3].fin && dates[3].fin < dates[3].debut) e.push('La fin des épreuves ne peut pas précéder leur début.');
    if (!/^\d+$/.test(frais) || Number(frais) <= 0) e.push('Les frais de concours doivent être un montant en FCFA, sans espace ni lettre.');
    setErrs(e);
    if (e.length === 0) setConfirmer(true);
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        {modifie && !publie ? <Statut ton="attente">Modifications non publiées</Statut> : <Statut ton="ok">Site à jour</Statut>}
        <a href="/fr/concours" target="_blank" rel="noopener noreferrer" className="lien inline-flex min-h-11 items-center gap-1.5">
          Voir la page publique <ExternalLink aria-hidden className="size-4" /><span className="sr-only">(s’ouvre dans un nouvel onglet)</span>
        </a>
      </div>

      {errs.length > 0 && (
        <Alert ton="erreur" titre="À corriger avant de publier" live="assertive">
          <ul className="list-disc pl-5">{errs.map((e) => <li key={e}>{e}</li>)}</ul>
        </Alert>
      )}
      {publie && <Alert ton="succes" titre="Modifications publiées" live="polite">La page Concours du site affiche les nouvelles informations. Dernière mise à jour : 15 décembre 2026.</Alert>}

      <form onSubmit={(e) => e.preventDefault()} noValidate className="space-y-6 rounded-lg border border-ligne bg-surface p-4 md:p-5">
        <fieldset>
          <legend className="mb-3 font-serif text-xl font-semibold">Calendrier</legend>
          <div className="space-y-4">
            {dates.map((d, i) => (
              <div key={d.etape} className="grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-end">
                <p className="font-semibold sm:pb-2.5">{d.etape}</p>
                <Field id={`d-${i}`} label={i === 3 || i === 5 ? 'Début' : 'Date'}>
                  {(p) => <input {...p} type="date" value={d.debut} onChange={(e) => { setDates(dates.map((x, j) => (j === i ? { ...x, debut: e.target.value } : x))); touche(); }} />}
                </Field>
                {(i === 3 || i === 5) ? (
                  <Field id={`f-${i}`} label="Fin">
                    {(p) => <input {...p} type="date" value={d.fin} onChange={(e) => { setDates(dates.map((x, j) => (j === i ? { ...x, fin: e.target.value } : x))); touche(); }} />}
                  </Field>
                ) : <span className="hidden sm:block" />}
              </div>
            ))}
          </div>
        </fieldset>

        <Field id="frais" label="Frais de concours (FCFA)" hint="Un nombre, sans espace. Exemple : 25000." className="max-w-xs">
          {(p) => <input {...p} type="text" inputMode="numeric" value={frais} onChange={(e) => { setFrais(e.target.value); touche(); }} />}
        </Field>

        {confirmer ? (
          <ConfirmInline titre="Publier ces modifications ?" confirmer="Oui, publier" onConfirm={() => { setConfirmer(false); setPublie(true); setModifie(false); }} onCancel={() => setConfirmer(false)}>
            <p>La page <strong>Concours</strong> du site public sera mise à jour <strong>immédiatement</strong> pour tous les visiteurs.</p>
          </ConfirmInline>
        ) : (
          <Button disabled={!modifie} aria-describedby="aide-pub" onClick={verifier}>
            <Send aria-hidden className="size-5" /> Publier les modifications
          </Button>
        )}
        <p id="aide-pub" className="text-sm text-discret">{modifie ? 'Vérifiez les dates, puis publiez.' : 'Modifiez une date ou un montant pour activer la publication.'}</p>
      </form>
    </div>
  );
}
