import { ImageIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

/** Emplacement de photo : légendé, en attendant les vraies photos de l'école. */
export function PhotoPlaceholder({
  legende,
  className,
}: {
  legende: string;
  className?: string;
}) {
  return (
    <figure className={cn('overflow-hidden rounded-md border border-ligne bg-bleu-pale', className)}>
      <div className="etiquette-photo flex aspect-[16/9] items-center justify-center">
        <ImageIcon aria-hidden className="size-8 text-bleu/50" />
      </div>
      <figcaption className="border-t border-ligne bg-surface px-3 py-2 text-sm text-discret">
        Photo : {legende}
      </figcaption>
    </figure>
  );
}
