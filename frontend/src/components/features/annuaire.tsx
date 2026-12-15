'use client';

import { useState } from 'react';
import { Eye, SearchX } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { buttonClasses } from '@/components/ui/button';
import { anciens, filieres } from '@/lib/data/reseau';
import { correspond } from '@/lib/texte';

export function Annuaire() {
  const [q, setQ] = useState('');
  const [filiere, setFiliere] = useState('');
  const [promo, setPromo] = useState('');
  const promos = [...new Set(anciens.map((a) => a.promotion))].sort();
  const [visible, setVisible] = useState({ employeur: true, poste: true, ville: true });

  const liste = anciens.filter((a) => correspond(`${a.nom} ${a.employeur ?? ''} ${a.poste ?? ''}`, q) && (!filiere || a.filiere === filiere) && (!promo || String(a.promotion) === promo));
  const selectCls = 'min-h-11 w-full rounded-md border border-ligne-forte bg-surface px-3 hover:border-encre';

  return (
    <div className="grid gap-10 xl:grid-cols-[1.5fr_1fr] xl:gap-12">
      <section aria-labelledby="ann" className="min-w-0">
        <h2 id="ann" className="sr-only">Résultats de l’annuaire</h2>
        <div className="mb-4 grid gap-4 rounded-lg border border-ligne bg-surface p-4 md:grid-cols-3">
          <div className="md:col-span-3">
            <label htmlFor="an-q" className="mb-1 block font-semibold">Nom, entreprise ou métier</label>
            <input id="an-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} className={selectCls} />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="an-f" className="mb-1 block font-semibold">Filière</label>
            <select id="an-f" value={filiere} onChange={(e) => setFiliere(e.target.value)} className={selectCls}>
              <option value="">Toutes les filières</option>
              {filieres.map((f) => <option key={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="an-p" className="mb-1 block font-semibold">Promotion</label>
            <select id="an-p" value={promo} onChange={(e) => setPromo(e.target.value)} className={selectCls}>
              <option value="">Toutes</option>
              {promos.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <p aria-live="polite" className="mb-3 font-semibold">{liste.length} ancien{liste.length > 1 ? 's' : ''}</p>
        {liste.length === 0 ? (
          <div className="rounded-md border border-ligne bg-surface p-6">
            <p className="flex items-center gap-2 font-serif text-xl font-semibold"><SearchX aria-hidden className="size-6 text-discret" /> Personne ne correspond.</p>
            <p className="mt-1 text-discret">Essayez avec moins de critères.</p>
            <button type="button" className={buttonClasses('secondary', 'mt-4')} onClick={() => { setQ(''); setFiliere(''); setPromo(''); }}>Effacer les filtres</button>
          </div>
        ) : (
          <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
            {liste.map((a) => (
              <li key={a.id} className="px-4 py-3">
                <p className="text-lg font-semibold">{a.nom}</p>
                <p className="text-[0.9375rem] text-discret">Promotion {a.promotion} · {a.filiere} · {a.ville}</p>
                {(a.poste || a.employeur) && <p className="mt-1">{[a.poste, a.employeur].filter(Boolean).join(' — ')}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <aside aria-labelledby="profil" className="min-w-0 self-start rounded-lg border border-ligne bg-surface p-5 xl:sticky xl:top-32">
        <h2 id="profil" className="text-xl">Mon profil dans l’annuaire</h2>
        <p className="mt-1 text-discret">Vous décidez de ce que les autres voient. Vous pouvez changer d’avis à tout moment.</p>
        <fieldset className="mt-4 space-y-1">
          <legend className="sr-only">Informations visibles</legend>
          {([['ville', 'Ma ville'], ['poste', 'Mon poste'], ['employeur', 'Mon employeur']] as const).map(([cle, label]) => (
            <label key={cle} className="flex min-h-11 cursor-pointer items-center gap-3">
              <input type="checkbox" className="size-6 accent-vert" checked={visible[cle]} onChange={(e) => setVisible({ ...visible, [cle]: e.target.checked })} />
              {label}
            </label>
          ))}
        </fieldset>
        <div className="mt-4 rounded-md border border-dashed border-ligne-forte bg-fond p-3">
          <p className="mb-1 flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-discret"><Eye aria-hidden className="size-4" /> Ce que les autres voient</p>
          <p className="font-semibold">Compte de démonstration</p>
          <p className="text-[0.9375rem] text-discret">Promotion 2019 · Génie informatique{visible.ville ? ' · Yaoundé' : ''}</p>
          {(visible.poste || visible.employeur) && <p className="mt-1">{[visible.poste && 'Ingénieur logiciel', visible.employeur && 'Studio Équateur'].filter(Boolean).join(' — ')}</p>}
        </div>
        <Alert ton="info" className="mt-4">Votre nom, votre promotion et votre filière sont toujours affichés.</Alert>
      </aside>
    </div>
  );
}
