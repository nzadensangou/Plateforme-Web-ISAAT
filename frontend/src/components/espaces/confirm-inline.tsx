'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Confirmation placée dans la page (pas de fenêtre surgissante).
 * Elle nomme précisément l'objet concerné et dit ce qui va se passer.
 */
export function ConfirmInline({
  titre, children, confirmer, annuler, onConfirm, onCancel, danger,
}: {
  titre: string;
  children: ReactNode;
  confirmer: string;
  annuler?: string;
  onConfirm: () => void;
  onCancel: () => void;
  danger?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="alertdialog" aria-labelledby="confirm-titre" className="rounded-lg border-2 border-[#a8780f] bg-ocre-pale p-4 text-ocre-texte outline-none">
      <p id="confirm-titre" className="flex items-center gap-2 text-lg font-bold">
        <TriangleAlert aria-hidden className="size-5" />
        {titre}
      </p>
      <div className="mt-2">{children}</div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>{confirmer}</Button>
        <Button variant="secondary" onClick={onCancel}>{annuler ?? 'Annuler'}</Button>
      </div>
    </div>
  );
}
