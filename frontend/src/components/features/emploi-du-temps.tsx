'use client';

import { useState } from 'react';
import { MapPin, User } from 'lucide-react';
import { Statut } from '@/components/ui/badge';
import { Tableau, td, th } from '@/components/ui/tableau';
import { cn } from '@/lib/cn';
import { cours, datesSemaine, dateAvecAnnee, examens, heureFr, jours, maintenant, type Cours } from '@/lib/data/etudiant';

function Carte({ c }: { c: Cours }) {
  const annule = Boolean(c.report);
  return (
    <li className={cn('rounded-md border bg-surface p-3', annule ? 'border-danger' : c.changement ? 'border-[#a8780f]' : 'border-ligne')}>
      <p className="font-semibold tabular-nums">{heureFr(c.debut)} – {heureFr(c.fin)}</p>
      <p className={cn('mt-0.5 text-lg font-semibold leading-snug', annule && 'text-discret line-through decoration-1')}>
        {c.matiere}
      </p>
      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9375rem]">
        <Statut ton={c.type === 'Rattrapage' ? 'cours' : 'neutre'} sansIcone>{c.type}</Statut>
      </p>
      <p className="mt-2 flex items-center gap-1.5 text-[0.9375rem]"><MapPin aria-hidden className="size-4 text-bleu" /> {c.salle}</p>
      <p className="mt-0.5 flex items-center gap-1.5 text-[0.9375rem] text-discret"><User aria-hidden className="size-4" /> {c.enseignant}</p>
      {c.changement && (
        <p className="mt-2"><Statut ton="attente">Salle changée (avant : {c.changement.ancienneSalle})</Statut></p>
      )}
      {c.report && (
        <div className="mt-2 space-y-1">
          <Statut ton="refus">Cours reporté — {c.report.motif.toLowerCase()}</Statut>
          <p className="text-[0.9375rem]">Nouvelle date : {c.report.nouvelle}</p>
        </div>
      )}
    </li>
  );
}

export function EmploiDuTemps() {
  const [jour, setJour] = useState(maintenant.jour);

  return (
    <div>
      <p className="mb-3 font-semibold">Semaine du 14 au 19 décembre 2026</p>

      {/* Téléphone : un jour à la fois */}
      <div role="group" aria-label="Choisir un jour" className="mb-4 grid grid-cols-6 gap-1 md:hidden">
        {jours.map((j, i) => (
          <button
            key={j}
            type="button"
            aria-pressed={jour === i}
            onClick={() => setJour(i)}
            className={cn(
              'flex min-h-14 flex-col items-center justify-center rounded-md border-2 text-sm font-semibold leading-tight',
              jour === i ? 'border-bleu bg-bleu text-white' : 'border-ligne bg-surface text-encre hover:border-bleu',
            )}
          >
            <span>{j.slice(0, 3)}.</span>
            <span className="text-lg">{datesSemaine[i]}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3 2xl:grid-cols-6">
        {jours.map((j, i) => {
          const duJour = cours.filter((c) => c.jour === i);
          return (
            <section key={j} aria-labelledby={`jour-${i}`} className={cn(jour === i ? 'block' : 'hidden', 'md:block')}>
              <h3 id={`jour-${i}`} className="mb-2 flex items-baseline justify-between border-b-2 border-bleu pb-1 font-sans text-base font-bold">
                <span>{j} {datesSemaine[i]}</span>
                {i === maintenant.jour && <span className="text-sm font-semibold text-orange">Aujourd’hui</span>}
              </h3>
              {duJour.length > 0 ? (
                <ul className="space-y-2">{duJour.map((c) => <Carte key={c.id} c={c} />)}</ul>
              ) : (
                <p className="rounded-md border border-dashed border-ligne-forte p-3 text-discret">Pas de cours.</p>
              )}
            </section>
          );
        })}
      </div>

      <section aria-labelledby="examens" className="mt-10">
        <h2 id="examens" className="mb-3 text-xl md:text-2xl">Examens et rattrapages</h2>
        <Tableau legende="Calendrier des examens et rattrapages" className="hidden md:block">
          <thead>
            <tr>
              <th scope="col" className={th}>Date</th>
              <th scope="col" className={th}>Heure</th>
              <th scope="col" className={th}>Matière</th>
              <th scope="col" className={th}>Salle</th>
              <th scope="col" className={th}>Type</th>
            </tr>
          </thead>
          <tbody>
            {examens.map((e) => (
              <tr key={e.date + e.matiere}>
                <th scope="row" className={`${td} whitespace-nowrap font-semibold`}>{dateAvecAnnee(e.date)}</th>
                <td className={td}>{heureFr(e.heure)}</td>
                <td className={td}>{e.matiere}</td>
                <td className={td}>{e.salle}</td>
                <td className={td}><Statut ton={e.type === 'Examen' ? 'neutre' : 'cours'} sansIcone>{e.type}</Statut></td>
              </tr>
            ))}
          </tbody>
        </Tableau>
        <ul className="space-y-2 md:hidden">
          {examens.map((e) => (
            <li key={e.date + e.matiere} className="rounded-md border border-ligne bg-surface p-3">
              <p className="font-semibold">{dateAvecAnnee(e.date)} · {heureFr(e.heure)}</p>
              <p>{e.matiere}</p>
              <p className="text-[0.9375rem] text-discret">Salle {e.salle} · {e.type}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
