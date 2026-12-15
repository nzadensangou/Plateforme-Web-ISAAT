import type { ComponentProps } from 'react';
import { Link } from '@/i18n/navigation';
import { buttonClasses, type ButtonVariant } from './button';

/** Un lien qui a l'apparence d'un bouton (navigation vers une autre page). */
export function ButtonLink({
  variant = 'primary',
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}
