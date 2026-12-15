'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Save, Send } from 'lucide-react';
import Link from 'next/link';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { useBrouillon } from '@/hooks/use-brouillon';
import { cn } from '@/lib/cn';
import { filieres, villes } from '@/lib/data/reseau';

const vide = { type: '', titre: '', entreprise: '', ville: '', filiere: '', description: '', contact: '', limite: '' };
const etapes = ['Votre offre', 'Détails', 'Aperçu et envoi'];

export function DepotOffre() {
  const { valeur: v, maj, heure, effacer } = useBrouillon('issat-offre-brouillon', vide);
  const [etape, setEtape] = useState(0);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [envoye, setEnvoye] = useState(false);
  const titreRef = useRef<HTMLHeadingElement>(null);
  const set = (k: keyof typeof vide) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => maj({ ...v, [k]: e.target.value });

  useEffect(() => titreRef.current?.focus(), [etape]);

  function valider(n: number) {
    const e: Record<string, string> = {};
    if (n === 0) {
      if (!v.type) e.type = 'Choisissez le type d’offre.';
      if (!v.titre.trim()) e.titre = 'Donnez un intitulé clair à l’offre.';
      if (!v.entreprise.trim()) e.entreprise = 'Indiquez le nom de l’entreprise.';
    }
    if (n === 1) {
      if (!v.ville) e.ville = 'Choisissez une ville.';
      if (!v.filiere) e.filiere = 'Choisissez la filière visée.';
      if (v.description.trim().length < 30) e.description = 'Décrivez la mission en quelques phrases (30 caractères au moins).';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.contact.trim())) e.contact = 'Indiquez une adresse e-mail valide pour les candidatures. Exemple : rh@entreprise.com.';
      if (!v.limite) e.limite = 'Indiquez la date limite de candidature.';
    }
    setErrs(e);
    return Object.keys(e).length === 0;
  }

  if (envoye) {
    return (
      <div className="max-w-2xl space-y-4">
        <Alert ton="succes" titre="Offre envoyée" live="polite">L’école va la relire avant de la publier. Vous serez prévenu par e-mail.</Alert>
        <p className="flex items-center gap-2">Statut : <Statut ton="attente">En attente de validation</Statut></p>
        <Link href="/reseau/offres" className="lien inline-flex min-h-11 items-center">Retour aux offres</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <ol aria-label="Étapes" className="mb-6 flex flex-wrap gap-x-6 gap-y-2">
        {etapes.map((nom, i) => (
          <li key={nom} aria-current={i === etape ? 'step' : undefined} className={cn('flex items-center gap-2', i === etape ? 'font-bold text-bleu' : i < etape ? 'text-ok' : 'text-discret')}>
            <span className={cn('flex size-7 items-center justify-center rounded-full border-2 text-sm', i === etape ? 'border-bleu bg-bleu text-white' : i < etape ? 'border-ok bg-ok-pale' : 'border-ligne-forte')}>{i + 1}</span>
            {nom}
          </li>
        ))}
      </ol>

      <form noValidate onSubmit={(e) => e.preventDefault()} className="space-y-5 rounded-lg border border-ligne bg-surface p-4 md:p-5">
        <h2 ref={titreRef} tabIndex={-1} className="text-xl outline-none md:text-2xl">Étape {etape + 1} sur 3 — {etapes[etape]}</h2>

        {etape === 0 && (
          <>
            <Field id="d-type" label="Type d’offre" required error={errs.type}>
              {(p) => <select {...p} value={v.type} onChange={set('type')}><option value="" disabled>Choisir un type</option><option>Stage</option><option>Emploi</option><option>Projet de fin d’études</option></select>}
            </Field>
            <Field id="d-titre" label="Intitulé" hint="Exemple : Stage de 3 mois — développement web." required error={errs.titre}>
              {(p) => <input {...p} type="text" value={v.titre} onChange={set('titre')} />}
            </Field>
            <Field id="d-ent" label="Entreprise" required error={errs.entreprise}>
              {(p) => <input {...p} type="text" autoComplete="organization" value={v.entreprise} onChange={set('entreprise')} />}
            </Field>
          </>
        )}
        {etape === 1 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="d-ville" label="Ville" required error={errs.ville}>
                {(p) => <select {...p} value={v.ville} onChange={set('ville')}><option value="" disabled>Choisir</option>{villes.map((x) => <option key={x}>{x}</option>)}</select>}
              </Field>
              <Field id="d-fil" label="Filière visée" required error={errs.filiere}>
                {(p) => <select {...p} value={v.filiere} onChange={set('filiere')}><option value="" disabled>Choisir</option>{filieres.map((x) => <option key={x}>{x}</option>)}</select>}
              </Field>
            </div>
            <Field id="d-desc" label="Description de la mission" required error={errs.description}>
              {(p) => <textarea {...p} rows={5} value={v.description} onChange={set('description')} />}
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="d-contact" label="E-mail pour les candidatures" required error={errs.contact}>
                {(p) => <input {...p} type="email" inputMode="email" value={v.contact} onChange={set('contact')} />}
              </Field>
              <Field id="d-lim" label="Date limite" required error={errs.limite}>
                {(p) => <input {...p} type="date" value={v.limite} onChange={set('limite')} />}
              </Field>
            </div>
          </>
        )}
        {etape === 2 && (
          <>
            <p className="text-discret">Relisez votre offre telle qu’elle apparaîtra aux étudiants.</p>
            <div className="rounded-md border border-dashed border-ligne-forte bg-fond p-4">
              <p className="flex flex-wrap items-center gap-2 text-sm text-discret"><Statut ton="cours" sansIcone>{v.type}</Statut> {v.ville} · {v.filiere}</p>
              <p className="mt-1 text-lg font-semibold">{v.titre}</p>
              <p className="text-discret">{v.entreprise}</p>
              <p className="mt-2">{v.description}</p>
              <p className="mt-2 text-sm text-discret">Candidatures à {v.contact} avant le {v.limite}</p>
            </div>
            <p className="text-[0.9875rem]">En envoyant, l’offre passe au statut <strong>« En attente de validation »</strong> : l’école la relit avant publication.</p>
          </>
        )}

        <div className="flex flex-wrap items-center gap-3 border-t border-ligne pt-4">
          {etape > 0 && <Button variant="secondary" onClick={() => { setErrs({}); setEtape(etape - 1); }}><ArrowLeft aria-hidden className="size-5" /> Précédent</Button>}
          {etape < 2 && <Button onClick={() => { if (valider(etape)) setEtape(etape + 1); }}>Suivant <ArrowRight aria-hidden className="size-5" /></Button>}
          {etape === 2 && <Button onClick={() => { effacer(); setEnvoye(true); }}><Send aria-hidden className="size-5" /> Envoyer l’offre</Button>}
          <p aria-live="polite" className="ml-auto flex items-center gap-1.5 text-sm text-discret"><Save aria-hidden className="size-4" />{heure ? `Brouillon enregistré à ${heure}` : 'Enregistrement automatique'}</p>
        </div>
      </form>
    </div>
  );
}
