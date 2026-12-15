'use client';

import { useState } from 'react';
import { Archive, Eye, Megaphone, RotateCcw, Save, Send } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { dateAvecAnnee } from '@/lib/data/etudiant';
import { actusAdmin, type ActuAdmin } from '@/lib/data/gestion';

const ton = { publie: 'ok', brouillon: 'neutre', archive: 'archive' } as const;
const lib = { publie: 'Publiée', brouillon: 'Brouillon', archive: 'Archivée' } as const;
const categories = ['Concours', 'Vie de l’école', 'Étudiants', 'Avis'];

export function GestionActualites() {
  const [liste, setListe] = useState<ActuAdmin[]>(actusAdmin);
  const [annuler, setAnnuler] = useState<{ id: string; avant: ActuAdmin['statut'] | null; message: string } | null>(null);
  const [form, setForm] = useState({ titre: '', categorie: '', texte: '', urgent: false });
  const [errs, setErrs] = useState<Partial<Record<'titre' | 'categorie' | 'texte', string>>>({});

  function changer(id: string, statut: ActuAdmin['statut'], message: string) {
    const avant = liste.find((a) => a.id === id)!.statut;
    setListe((l) => l.map((a) => (a.id === id ? { ...a, statut } : a)));
    setAnnuler({ id, avant, message });
  }

  function defaire() {
    if (!annuler) return;
    const { id, avant } = annuler;
    setListe((l) => (avant === null ? l.filter((a) => a.id !== id) : l.map((a) => (a.id === id ? { ...a, statut: avant } : a))));
    setAnnuler(null);
  }

  function creer(statut: 'brouillon' | 'publie') {
    const e: typeof errs = {};
    if (!form.titre.trim()) e.titre = 'Donnez un titre à l’actualité.';
    if (!form.categorie) e.categorie = 'Choisissez une catégorie.';
    if (form.texte.trim().length < 10 && statut === 'publie') e.texte = 'Écrivez le texte avant de publier (10 caractères au moins).';
    setErrs(e);
    if (Object.keys(e).length) return;
    const id = `n${liste.length + 1}`;
    setListe((l) => [{ id, titre: form.titre.trim(), categorie: form.categorie, urgent: form.urgent, statut, date: '2026-12-15', texte: form.texte }, ...l]);
    setAnnuler({ id, avant: null, message: statut === 'publie' ? 'Actualité publiée sur le site.' : 'Brouillon enregistré.' });
    setForm({ titre: '', categorie: '', texte: '', urgent: false });
  }

  return (
    <div className="grid gap-10 xl:grid-cols-[1.1fr_1fr] xl:gap-12">
      <section aria-labelledby="liste" className="min-w-0">
        <h2 id="liste" className="mb-3 text-xl md:text-2xl">Actualités et avis</h2>
        <div aria-live="polite">
          {annuler && (
            <Alert ton="succes" className="mb-3">
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {annuler.message}
                <button type="button" className="lien min-h-9 font-semibold" onClick={defaire}>Annuler</button>
              </span>
            </Alert>
          )}
        </div>
        <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
          {liste.map((a) => (
            <li key={a.id} className="px-4 py-3">
              <div className="flex flex-wrap items-center gap-2 text-sm text-discret">
                <time dateTime={a.date}>{dateAvecAnnee(a.date)}</time>
                <Statut ton={ton[a.statut]}>{lib[a.statut]}</Statut>
                {a.urgent && <Statut ton="refus"><Megaphone aria-hidden className="hidden" />Avis urgent</Statut>}
              </div>
              <p className="mt-1 text-lg font-semibold">{a.titre}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {a.statut === 'brouillon' && <Button className="min-h-10" onClick={() => changer(a.id, 'publie', `« ${a.titre} » est publiée.`)}><Send aria-hidden className="size-4" /> Publier</Button>}
                {a.statut === 'publie' && <Button variant="secondary" className="min-h-10" onClick={() => changer(a.id, 'archive', `« ${a.titre} » est archivée : elle n’apparaît plus sur le site.`)}><Archive aria-hidden className="size-4" /> Archiver</Button>}
                {a.statut === 'archive' && <Button variant="secondary" className="min-h-10" onClick={() => changer(a.id, 'brouillon', `« ${a.titre} » est repassée en brouillon.`)}><RotateCcw aria-hidden className="size-4" /> Remettre en brouillon</Button>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="nouvelle" className="min-w-0">
        <h2 id="nouvelle" className="mb-3 text-xl md:text-2xl">Nouvelle actualité</h2>
        <form noValidate onSubmit={(e) => e.preventDefault()} className="space-y-5 rounded-lg border border-ligne bg-surface p-4 md:p-5">
          <Field id="a-titre" label="Titre" required error={errs.titre}>
            {(p) => <input {...p} type="text" value={form.titre} onChange={(e) => setForm({ ...form, titre: e.target.value })} />}
          </Field>
          <Field id="a-cat" label="Catégorie" required error={errs.categorie}>
            {(p) => (
              <select {...p} value={form.categorie} onChange={(e) => setForm({ ...form, categorie: e.target.value })}>
                <option value="" disabled>Choisir une catégorie</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            )}
          </Field>
          <Field id="a-texte" label="Texte" error={errs.texte}>
            {(p) => <textarea {...p} rows={5} value={form.texte} onChange={(e) => setForm({ ...form, texte: e.target.value })} />}
          </Field>
          <label className="flex min-h-11 cursor-pointer items-center gap-3">
            <input type="checkbox" className="size-6 accent-vert" checked={form.urgent} onChange={(e) => setForm({ ...form, urgent: e.target.checked })} />
            <span><strong>Avis urgent</strong> <span className="text-discret">— affiché en haut du site</span></span>
          </label>

          <div aria-label="Aperçu" className="rounded-md border border-dashed border-ligne-forte bg-fond p-4">
            <p className="mb-2 flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-discret"><Eye aria-hidden className="size-4" /> Aperçu sur le site</p>
            {form.titre || form.texte ? (
              <>
                <p className="flex items-center gap-2 text-sm text-discret">15 décembre 2026 {form.categorie && <Statut ton="neutre" sansIcone>{form.categorie}</Statut>} {form.urgent && <Statut ton="refus">Urgent</Statut>}</p>
                <p className="mt-1 font-serif text-xl font-semibold">{form.titre || 'Titre de l’actualité'}</p>
                <p className="mt-1 text-discret">{form.texte || 'Le texte apparaîtra ici.'}</p>
              </>
            ) : <p className="text-discret">Commencez à écrire : l’aperçu se met à jour en direct.</p>}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button type="button" onClick={() => creer('publie')}><Send aria-hidden className="size-5" /> Publier</Button>
            <Button type="button" variant="secondary" onClick={() => creer('brouillon')}><Save aria-hidden className="size-5" /> Enregistrer le brouillon</Button>
          </div>
        </form>
      </section>
    </div>
  );
}
