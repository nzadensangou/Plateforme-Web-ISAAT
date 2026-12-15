'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';

const CLE = 'issat-dossier-pieces';

/** Liste à cocher des pièces du dossier. La progression est gardée dans le navigateur. */
export function ChecklistDossier({ pieces }: { pieces: { id: string; texte: string }[] }) {
  const t = useTranslations('concours');
  const [coches, setCoches] = useState<string[]>([]);

  useEffect(() => {
    try {
      const v = localStorage.getItem(CLE);
      if (v) setCoches(JSON.parse(v));
    } catch {
      /* stockage indisponible : la liste fonctionne quand même */
    }
  }, []);

  function enregistrer(suite: string[]) {
    setCoches(suite);
    try {
      localStorage.setItem(CLE, JSON.stringify(suite));
    } catch {
      /* ignoré */
    }
  }

  const n = coches.length;
  return (
    <div className="rounded-md border border-ligne bg-surface p-4 md:p-5">
      <fieldset>
        <legend className="sr-only">{t('dossier')}</legend>
        <ul className="divide-y divide-ligne">
          {pieces.map((p) => (
            <li key={p.id}>
              <label className="flex min-h-12 cursor-pointer items-start gap-3 py-2.5 hover:bg-fond">
                <input
                  type="checkbox"
                  className="mt-0.5 size-6 shrink-0 accent-bleu"
                  checked={coches.includes(p.id)}
                  onChange={() => enregistrer(coches.includes(p.id) ? coches.filter((x) => x !== p.id) : [...coches, p.id])}
                />
                <span className={coches.includes(p.id) ? 'text-discret line-through decoration-1' : ''}>{p.texte}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ligne pt-4">
        <p aria-live="polite" className="font-semibold">
          {t('dossierProgres', { n, total: pieces.length })}
        </p>
        <progress value={n} max={pieces.length} className="h-2 w-40 accent-bleu" aria-hidden />
        {n > 0 && (
          <Button variant="quiet" className="ml-auto" onClick={() => enregistrer([])}>
            {t('dossierReinit')}
          </Button>
        )}
      </div>
      <p className="mt-2 text-sm text-discret">{t('dossierSauvegarde')}</p>
    </div>
  );
}
