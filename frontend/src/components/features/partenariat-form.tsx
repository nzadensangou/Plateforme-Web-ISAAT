'use client';

import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { dateAvecAnnee } from '@/lib/data/etudiant';
import { partenariats as initial } from '@/lib/data/reseau';

const types = ['Convention de stage', 'Projets tutorés', 'Recherche commune', 'Formation continue', 'Autre'];

export function PartenariatForm() {
  const [liste, setListe] = useState(initial);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);
  const resume = useRef<HTMLDivElement>(null);
  const n = Object.keys(errs).length;
  useEffect(() => { if (n) resume.current?.focus(); }, [errs, n]);

  function envoyer(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const g = (k: string) => String(f.get(k) ?? '').trim();
    const e: Record<string, string> = {};
    if (!g('organisation')) e.organisation = 'Indiquez le nom de votre organisation.';
    if (!g('type')) e.type = 'Choisissez le type de collaboration.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(g('email'))) e.email = 'Indiquez une adresse e-mail valide pour vous répondre.';
    if (g('proposition').length < 30) e.proposition = 'Décrivez votre proposition en quelques phrases (30 caractères au moins).';
    setErrs(e);
    setOk(false);
    if (Object.keys(e).length) return;
    setListe((l) => [{ id: `p${l.length + 1}`, organisation: g('organisation'), objet: g('type'), date: '2026-12-15', statut: 'envoyee' }, ...l]);
    setOk(true);
    ev.currentTarget.reset();
  }

  return (
    <div className="grid gap-10 xl:grid-cols-[1.1fr_1fr] xl:gap-12">
      <section aria-labelledby="prop" className="min-w-0">
        <h2 id="prop" className="mb-3 text-xl md:text-2xl">Proposer un partenariat</h2>
        {ok && <Alert ton="succes" titre="Proposition envoyée" live="polite" className="mb-4">Elle apparaît dans le suivi, avec le statut « Envoyée ». La direction vous répond sous quinze jours.</Alert>}
        {n > 0 && (
          <div ref={resume} tabIndex={-1} role="alert" className="mb-4 outline-none">
            <Alert ton="erreur" titre={`${n} champ${n > 1 ? 's sont' : ' est'} à corriger`}>
              <ul className="list-disc pl-5">{Object.entries(errs).map(([k, m]) => <li key={k}><a href={`#p-${k}`} className="lien font-semibold !text-[#6e1519]">{m}</a></li>)}</ul>
            </Alert>
          </div>
        )}
        <form onSubmit={envoyer} noValidate className="space-y-5 rounded-lg border border-ligne bg-surface p-4 md:p-5">
          <Field id="p-organisation" label="Organisation" required error={errs.organisation}>{(p) => <input {...p} name="organisation" type="text" autoComplete="organization" />}</Field>
          <Field id="p-type" label="Type de collaboration" required error={errs.type}>
            {(p) => <select {...p} name="type" defaultValue=""><option value="" disabled>Choisir un type</option>{types.map((t) => <option key={t}>{t}</option>)}</select>}
          </Field>
          <Field id="p-email" label="E-mail de contact" required error={errs.email}>{(p) => <input {...p} name="email" type="email" inputMode="email" autoComplete="email" />}</Field>
          <Field id="p-proposition" label="Votre proposition" hint="Ce que vous proposez, ce que vous attendez de l’école, la durée envisagée." required error={errs.proposition}>
            {(p) => <textarea {...p} name="proposition" rows={5} />}
          </Field>
          <Button type="submit"><Send aria-hidden className="size-5" /> Envoyer la proposition</Button>
        </form>
      </section>

      <section aria-labelledby="suivi" className="min-w-0">
        <h2 id="suivi" className="mb-3 text-xl md:text-2xl">Suivi de mes propositions</h2>
        <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
          {liste.map((p) => (
            <li key={p.id} className="px-4 py-3">
              <p className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">{p.organisation}</span>
                <Statut ton={p.statut === 'traitee' ? 'ok' : p.statut === 'en_cours' ? 'cours' : 'neutre'}>{p.statut === 'traitee' ? 'Acceptée' : p.statut === 'en_cours' ? 'À l’étude' : 'Envoyée'}</Statut>
              </p>
              <p className="text-discret">{p.objet}</p>
              <p className="text-sm text-discret">Déposée le {dateAvecAnnee(p.date)}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
