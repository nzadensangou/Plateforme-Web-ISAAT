'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { correspond } from '@/lib/texte';
import { QuestionItem } from './question-item';

type Item = { id: string; q: string; r: string };

export function FaqRecherche({ items }: { items: Item[] }) {
  const t = useTranslations('faq');
  const [requete, setRequete] = useState('');
  const visibles = items.filter((i) => correspond(`${i.q} ${i.r}`, requete));

  return (
    <div>
      <div role="search" className="max-w-xl">
        <label htmlFor="faq-recherche" className="mb-1 block font-semibold">
          {t('rechercherLabel')}
        </label>
        <input
          id="faq-recherche"
          type="search"
          value={requete}
          onChange={(e) => setRequete(e.target.value)}
          placeholder={t('placeholder')}
          className="min-h-12 w-full rounded-md border border-ligne-forte bg-surface px-3 text-base hover:border-encre"
        />
      </div>

      <p aria-live="polite" className="mt-3 text-sm text-discret">
        {t('compteur', { n: visibles.length, total: items.length })}
      </p>

      {visibles.length > 0 ? (
        <div className="mt-2 max-w-3xl border-y border-ligne bg-surface px-3">
          {visibles.map((i) => (
            <QuestionItem key={i.id} q={i.q} r={i.r} id={i.id} />
          ))}
        </div>
      ) : (
        <div className="mt-2 max-w-3xl rounded-md border border-ligne bg-surface p-6">
          <p className="flex items-center gap-2 font-serif text-xl font-semibold">
            <SearchX aria-hidden className="size-6 text-discret" />
            {t('aucun')}
          </p>
          <p className="mt-2 text-discret">{t('aucunAide')}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => setRequete('')}>
              {t('reinitialiser')}
            </Button>
            <Link href="/contact" className="lien inline-flex min-h-11 items-center">
              {t('contactLien')}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
