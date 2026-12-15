'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/cn';

const noms: Record<string, string> = { fr: 'Français', en: 'English' };

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('header');

  return (
    <nav aria-label={t('langue')} className={cn('flex items-center gap-1', className)}>
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          lang={l}
          hrefLang={l}
          title={noms[l]}
          aria-current={l === locale ? 'true' : undefined}
          className={cn(
            'inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border-2 px-2 text-sm font-bold',
            l === locale
              ? 'border-bleu bg-bleu text-white'
              : 'border-transparent text-bleu underline underline-offset-4 hover:bg-bleu-pale',
          )}
        >
          <span aria-hidden>{l.toUpperCase()}</span>
          <span className="sr-only">{noms[l]}</span>
        </Link>
      ))}
    </nav>
  );
}
