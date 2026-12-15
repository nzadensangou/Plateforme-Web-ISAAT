'use client';

import { useState } from 'react';
import { ChevronRight, Mail } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Statut, type TonStatut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { cn } from '@/lib/cn';
import { dateAvecAnnee } from '@/lib/data/etudiant';
import { messages as msgs, requetesAdmin, type Message, type RequeteAdmin } from '@/lib/data/gestion';

type Mode = 'messages' | 'requetes';
type Statuts = Message['statut'] | RequeteAdmin['statut'];

const libelles: Record<Statuts, string> = {
  nouveau: 'Nouveau', en_cours: 'En cours', traite: 'Traité', envoyee: 'À prendre en charge', traitee: 'Traitée', rejetee: 'Rejetée',
};
const tons: Record<Statuts, TonStatut> = {
  nouveau: 'attente', en_cours: 'cours', traite: 'ok', envoyee: 'attente', traitee: 'ok', rejetee: 'refus',
};

type Ligne = { id: string; de: string; sujet: string; date: string; statut: Statuts; corps: string; email?: string; motif?: string };

export function BoiteReception({ mode }: { mode: Mode }) {
  const initial: Ligne[] =
    mode === 'messages'
      ? msgs.map((m) => ({ id: m.id, de: m.de, sujet: m.sujet, date: m.date, statut: m.statut, corps: m.corps, email: m.email }))
      : requetesAdmin.map((r) => ({ id: r.id, de: `${r.etudiant} (${r.matricule})`, sujet: r.objet, date: r.date, statut: r.statut, corps: r.corps }));
  const [lignes, setLignes] = useState<Ligne[]>(initial);
  const aTraiter: Statuts[] = mode === 'messages' ? ['nouveau', 'en_cours'] : ['envoyee', 'en_cours'];
  const [filtre, setFiltre] = useState<'tous' | 'a_traiter'>('a_traiter');
  const [rejet, setRejet] = useState<string | null>(null);
  const [motif, setMotif] = useState('');
  const [erreur, setErreur] = useState('');
  const [info, setInfo] = useState('');

  const visibles = filtre === 'tous' ? lignes : lignes.filter((l) => aTraiter.includes(l.statut));
  const maj = (id: string, statut: Statuts, message: string, m?: string) => {
    setLignes((ls) => ls.map((l) => (l.id === id ? { ...l, statut, motif: m ?? l.motif } : l)));
    setInfo(message);
  };

  return (
    <div>
      <div role="group" aria-label="Filtrer" className="mb-4 flex flex-wrap gap-2">
        {([['a_traiter', `À traiter (${lignes.filter((l) => aTraiter.includes(l.statut)).length})`], ['tous', `Tous (${lignes.length})`]] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={filtre === id} onClick={() => setFiltre(id)}
            className={cn('min-h-11 rounded-md border-2 px-4 font-semibold', filtre === id ? 'border-bleu bg-bleu text-white' : 'border-bleu bg-surface text-bleu hover:bg-bleu-pale')}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">{info && <Alert ton="succes" className="mb-3">{info}</Alert>}</div>

      {visibles.length === 0 ? (
        <div className="rounded-md border border-ligne bg-surface p-6">
          <p className="font-serif text-xl font-semibold">Rien à traiter.</p>
          <p className="mt-1 text-discret">Tous les éléments ont été traités. Affichez « Tous » pour consulter l’historique.</p>
        </div>
      ) : (
        <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
          {visibles.map((l) => (
            <li key={l.id}>
              <details className="group">
                <summary className="flex min-h-20 cursor-pointer list-none items-start gap-3 px-4 py-3 hover:bg-bleu-pale/50 [&::-webkit-details-marker]:hidden">
                  <ChevronRight aria-hidden className="mt-1.5 size-5 shrink-0 text-bleu transition-transform group-open:rotate-90" />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-discret">
                      <time dateTime={l.date}>{dateAvecAnnee(l.date)}</time>
                      <Statut ton={tons[l.statut]}>{libelles[l.statut]}</Statut>
                    </span>
                    <span className="mt-1 block text-lg font-semibold">{l.sujet}</span>
                    <span className="block text-discret">{l.de}</span>
                  </span>
                </summary>
                <div className="pb-4 pl-12 pr-4">
                  <p className="max-w-3xl rounded-md bg-fond p-3">{l.corps}</p>
                  {l.motif && <p className="mt-2 text-[0.9875rem]"><strong>Motif du refus :</strong> {l.motif}</p>}

                  <div className="mt-3 flex flex-wrap gap-2">
                    {mode === 'messages' && l.email && (
                      <a href={`mailto:${l.email}?subject=Re : ${encodeURIComponent(l.sujet)}`} className="inline-flex min-h-10 items-center gap-2 rounded-md border-2 border-bleu bg-surface px-3 font-semibold text-bleu hover:bg-bleu-pale"><Mail aria-hidden className="size-4" /> Répondre par e-mail</a>
                    )}
                    {(l.statut === 'nouveau' || l.statut === 'envoyee') && (
                      <Button variant="secondary" className="min-h-10" onClick={() => maj(l.id, 'en_cours', 'Pris en charge : l’expéditeur voit maintenant « En cours ».')}>Prendre en charge</Button>
                    )}
                    {mode === 'messages' && l.statut !== 'traite' && (
                      <Button className="min-h-10" onClick={() => maj(l.id, 'traite', 'Message marqué comme traité.')}>Marquer comme traité</Button>
                    )}
                    {mode === 'requetes' && l.statut !== 'traitee' && l.statut !== 'rejetee' && rejet !== l.id && (
                      <>
                        <Button className="min-h-10" onClick={() => maj(l.id, 'traitee', 'Requête traitée : l’étudiant est prévenu.')}>Marquer comme traitée</Button>
                        <Button variant="danger" className="min-h-10" onClick={() => { setRejet(l.id); setMotif(''); setErreur(''); }}>Rejeter…</Button>
                      </>
                    )}
                  </div>

                  {rejet === l.id && (
                    <div className="mt-3 max-w-xl rounded-lg border border-ligne p-3">
                      <Field id={`mo-${l.id}`} label="Motif du rejet" hint="L’étudiant verra ce motif." required error={erreur}>
                        {(p) => <textarea {...p} rows={3} value={motif} onChange={(e) => setMotif(e.target.value)} />}
                      </Field>
                      <div className="mt-3 flex gap-2">
                        <Button variant="danger" className="min-h-10" onClick={() => { if (motif.trim().length < 10) { setErreur('Un rejet doit être expliqué (10 caractères au moins).'); return; } maj(l.id, 'rejetee', 'Requête rejetée avec son motif.', motif.trim()); setRejet(null); }}>Confirmer le rejet</Button>
                        <Button variant="secondary" className="min-h-10" onClick={() => setRejet(null)}>Annuler</Button>
                      </div>
                    </div>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
