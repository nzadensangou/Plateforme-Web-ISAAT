import type { ReactNode } from 'react';
import { CircleAlert } from 'lucide-react';
import { cn } from '@/lib/cn';

export const controlClasses =
  'block min-h-11 w-full rounded-md border border-ligne-forte bg-surface px-3 py-2 text-base text-encre ' +
  'placeholder:text-[#6f695f] hover:border-encre disabled:bg-[#efebe3] disabled:text-discret';

type ControlProps = {
  id: string;
  className: string;
  'aria-describedby'?: string;
  'aria-invalid'?: true;
  'aria-required'?: true;
};

/**
 * Un champ : libellé toujours visible, aide avant la saisie,
 * erreur expliquée à côté du champ (texte + icône, pas seulement la couleur).
 */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  optional,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  children: (props: ControlProps) => ReactNode;
  className?: string;
}) {
  const hintId = hint ? `${id}-aide` : undefined;
  const errorId = error ? `${id}-erreur` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-base font-semibold">
        {label}
        {optional && <span className="ml-1 font-normal text-discret">(facultatif)</span>}
      </label>
      {hint && (
        <p id={hintId} className="mb-1.5 text-[0.9375rem] text-discret">
          {hint}
        </p>
      )}
      {children({
        id,
        className: cn(controlClasses, error && 'border-2 border-danger'),
        'aria-describedby': describedBy,
        'aria-invalid': error ? true : undefined,
        'aria-required': required ? true : undefined,
      })}
      {error && (
        <p id={errorId} className="mt-1.5 flex items-start gap-1.5 text-[0.9375rem] font-semibold text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
