import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'quiet' | 'danger';

/** Classes partagées entre <Button> et les liens qui ont l'apparence d'un bouton. */
export function buttonClasses(variant: ButtonVariant = 'primary', extra?: string) {
  return cn(
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-base font-semibold',
    'transition-colors select-none',
    'disabled:cursor-not-allowed disabled:border-ligne disabled:bg-[#e6e1d7] disabled:text-[#5c574f]',
    variant === 'primary' && 'border-2 border-bleu bg-bleu text-white hover:border-bleu-fonce hover:bg-bleu-fonce active:bg-black',
    variant === 'secondary' && 'border-2 border-bleu bg-surface text-bleu hover:bg-bleu-pale active:bg-[#cfdbf3]',
    variant === 'quiet' && 'border-2 border-transparent bg-transparent text-bleu underline underline-offset-4 hover:bg-bleu-pale',
    variant === 'danger' && 'border-2 border-danger bg-danger text-white hover:bg-[#82191e] hover:border-[#82191e]',
    extra,
  );
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant };

export function Button({ variant = 'primary', className, type = 'button', ...props }: Props) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
