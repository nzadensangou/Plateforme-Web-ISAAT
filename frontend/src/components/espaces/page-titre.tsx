import type { ReactNode } from 'react';

export function PageTitre({ titre, intro, children }: { titre: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 md:mb-8">
      <h1 className="text-[1.75rem] md:text-4xl">{titre}</h1>
      {intro && <p className="mt-2 max-w-2xl text-lg text-discret">{intro}</p>}
      {children}
    </div>
  );
}

export function Panneau({
  titre, id, action, children, className,
}: { titre: string; id: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={className}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id={id} className="text-xl md:text-2xl">{titre}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
