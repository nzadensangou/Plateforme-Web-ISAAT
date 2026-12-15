import { cn } from '@/lib/cn';

/** Gabarit gris pendant un chargement : la page garde sa forme, l'utilisateur sait que ça arrive. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn('animate-pulse rounded-md bg-[#e6e1d7]', className)} />;
}
