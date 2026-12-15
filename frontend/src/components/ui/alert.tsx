import type { ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/cn';

type Ton = 'info' | 'succes' | 'attention' | 'erreur';

const styles: Record<Ton, { box: string; icon: typeof Info }> = {
  info: { box: 'border-info bg-info-pale text-[#08324f]', icon: Info },
  succes: { box: 'border-ok bg-ok-pale text-[#10431f]', icon: CircleCheck },
  attention: { box: 'border-[#a8780f] bg-ocre-pale text-ocre-texte', icon: TriangleAlert },
  erreur: { box: 'border-danger bg-danger-pale text-[#6e1519]', icon: CircleAlert },
};

export function Alert({
  ton = 'info',
  titre,
  children,
  className,
  live,
}: {
  ton?: Ton;
  titre?: string;
  children?: ReactNode;
  className?: string;
  live?: 'polite' | 'assertive';
}) {
  const { box, icon: Icon } = styles[ton];
  return (
    <div
      role={live === 'assertive' ? 'alert' : live === 'polite' ? 'status' : undefined}
      className={cn('flex gap-3 rounded-md border-l-4 px-4 py-3', box, className)}
    >
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0">
        {titre && <p className="font-semibold">{titre}</p>}
        {children && <div className={cn(titre && 'mt-0.5', 'text-[0.9875rem]')}>{children}</div>}
      </div>
    </div>
  );
}
