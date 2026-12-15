import type { ReactNode } from 'react';
import { Archive, CircleCheck, CircleDot, Clock, FileEdit, Lock, XCircle, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

/** Un statut se lit (texte) et se voit (icône + couleur) : jamais la couleur seule. */
const tons = {
  ok: { classe: 'bg-ok-pale text-[#10431f] border-[#9cc9a9]', icone: CircleCheck },
  attente: { classe: 'bg-ocre-pale text-ocre-texte border-[#e0c37a]', icone: Clock },
  cours: { classe: 'bg-info-pale text-[#08324f] border-[#9fc1dc]', icone: CircleDot },
  refus: { classe: 'bg-danger-pale text-[#6e1519] border-[#e2a4a6]', icone: XCircle },
  neutre: { classe: 'bg-[#efebe3] text-[#3d3a35] border-ligne', icone: FileEdit },
  verrou: { classe: 'bg-vert-pale text-vert border-[#a9c9bb]', icone: Lock },
  archive: { classe: 'bg-[#efebe3] text-[#3d3a35] border-ligne', icone: Archive },
} satisfies Record<string, { classe: string; icone: LucideIcon }>;

export type TonStatut = keyof typeof tons;

export function Statut({ ton, children, className, sansIcone }: { ton: TonStatut; children: ReactNode; className?: string; sansIcone?: boolean }) {
  const { classe, icone: Icone } = tons[ton];
  return (
    <span
      className={cn(
        'inline-flex max-w-full items-start gap-1.5 rounded-sm border px-2 py-0.5 text-sm font-semibold leading-snug',
        classe,
        className,
      )}
    >
      {!sansIcone && <Icone aria-hidden className="mt-0.5 size-4 shrink-0" />}
      {children}
    </span>
  );
}
