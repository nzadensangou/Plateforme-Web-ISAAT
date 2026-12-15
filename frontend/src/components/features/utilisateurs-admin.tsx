'use client';

import { useState } from 'react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { correspond } from '@/lib/texte';
import { roles, utilisateurs as initial } from '@/lib/data/gestion';

export function UtilisateursAdmin() {
  const [base, setBase] = useState(initial);
  const [choix, setChoix] = useState<Record<string, string>>({});
  const [q, setQ] = useState('');
  const [info, setInfo] = useState('');

  const liste = base.filter((u) => correspond(`${u.nom} ${u.email} ${u.role}`, q));

  return (
    <div className="max-w-4xl">
      <div className="mb-4 max-w-md">
        <label htmlFor="uq" className="mb-1 block font-semibold">Chercher un utilisateur</label>
        <input id="uq" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nom, e-mail ou rôle"
          className="min-h-11 w-full rounded-md border border-ligne-forte bg-surface px-3 hover:border-encre" />
      </div>
      <div aria-live="polite">{info && <Alert ton="succes" className="mb-3">{info}</Alert>}</div>

      {liste.length === 0 ? (
        <p className="rounded-md border border-ligne bg-surface p-5">Aucun utilisateur ne correspond à « {q} ».</p>
      ) : (
        <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
          {liste.map((u) => {
            const nouveau = choix[u.id] ?? u.role;
            const change = nouveau !== u.role;
            return (
              <li key={u.id} className="flex flex-wrap items-end justify-between gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="block font-semibold">{u.nom}{u.self && <span className="ml-2 font-normal text-discret">(vous)</span>}</span>
                  <span className="text-[0.9375rem] text-discret">{u.email}</span>
                </span>
                <div className="flex flex-wrap items-end gap-2">
                  <div>
                    <label htmlFor={`r-${u.id}`} className="mb-0.5 block text-sm text-discret">Rôle</label>
                    <select id={`r-${u.id}`} disabled={u.self} aria-describedby={u.self ? `self-${u.id}` : undefined} value={nouveau}
                      onChange={(e) => setChoix({ ...choix, [u.id]: e.target.value })}
                      className="min-h-11 rounded-md border border-ligne-forte bg-surface px-3 hover:border-encre disabled:bg-[#efebe3]">
                      {roles.map((r) => <option key={r}>{r}</option>)}
                    </select>
                  </div>
                  <Button variant="secondary" disabled={!change} className="min-h-11"
                    onClick={() => { setBase(base.map((x) => (x.id === u.id ? { ...x, role: nouveau } : x))); setInfo(`Le rôle de ${u.nom} est maintenant « ${nouveau} ».`); setChoix({ ...choix, [u.id]: nouveau }); }}>
                    Enregistrer
                  </Button>
                </div>
                {u.self && <p id={`self-${u.id}`} className="basis-full text-sm text-discret">Vous ne pouvez pas modifier votre propre rôle : demandez à un autre administrateur.</p>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
