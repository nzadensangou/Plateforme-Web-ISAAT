import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export const th = 'border-b border-ligne bg-fond px-4 py-3 text-left text-sm font-bold uppercase tracking-wide text-discret';
export const td = 'border-b border-ligne px-4 py-3 align-top';

/** Tableau accessible : légende (masquée), défilement horizontal si l'écran est étroit. */
export function Tableau({ legende, children, className }: { legende: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('overflow-x-auto rounded-md border border-ligne bg-surface', className)}>
      <table className="w-full text-left text-base [&_tbody_tr:last-child_td]:border-b-0 [&_tbody_tr:last-child_th]:border-b-0">
        <caption className="sr-only">{legende}</caption>
        {children}
      </table>
    </div>
  );
}
