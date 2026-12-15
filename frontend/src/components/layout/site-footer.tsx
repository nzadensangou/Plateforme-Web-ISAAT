import { getLocale, getTranslations } from 'next-intl/server';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { ecole } from '@/lib/ecole';
import { t as tr } from '@/lib/localized';
import { Conteneur } from './conteneur';

export async function SiteFooter() {
  const t = await getTranslations('footer');
  const tn = await getTranslations('nav');
  const locale = await getLocale();

  return (
    <footer className="sur-fonce mt-16 bg-bleu text-white">
      <Conteneur className="grid gap-8 py-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-md bg-white">
              <img src="/emblem-issat.png" alt="" width={120} height={118} className="h-10 w-auto" />
            </span>
            <div className="leading-tight">
              <p className="font-serif text-2xl font-bold tracking-wide">{ecole.nom}</p>
              <p className="text-[0.9375rem] text-white/85">{tr(ecole.descripteur, locale)}</p>
            </div>
          </div>
          <address className="mt-4 space-y-2 text-[0.9875rem] not-italic">
            <p className="flex items-start gap-2">
              <MapPin aria-hidden className="mt-1 size-4 shrink-0" />
              {ecole.adresse}
            </p>
            <p className="flex items-start gap-2">
              <Phone aria-hidden className="mt-1 size-4 shrink-0" />
              <a className="lien" href={`tel:${ecole.telephone.replace(/\s/g, '')}`}>
                {ecole.telephone}
              </a>
            </p>
            <p className="flex items-start gap-2">
              <Mail aria-hidden className="mt-1 size-4 shrink-0" />
              <a className="lien" href={`mailto:${ecole.email}`}>
                {ecole.email}
              </a>
            </p>
            <p className="text-white/85">{tr(ecole.horaires, locale)}</p>
          </address>
        </div>

        <nav aria-label={t('liens')}>
          <h2 className="font-sans text-base font-bold uppercase tracking-wider text-white/80">{t('liens')}</h2>
          <ul className="mt-3 space-y-1">
            {(
              [
                ['/formations', 'formations'],
                ['/concours', 'concours'],
                ['/frais', 'frais'],
                ['/actualites', 'actualites'],
                ['/faq', 'faq'],
                ['/contact', 'contact'],
              ] as const
            ).map(([href, cle]) => (
              <li key={href}>
                <Link href={href} className="lien inline-flex min-h-9 items-center">
                  {tn(cle)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-base font-bold uppercase tracking-wider text-white/80">{t('espaces')}</h2>
          <p className="mt-3 text-[0.9875rem] text-white/90">{t('espacesTexte')}</p>
          <Link href="/connexion" className="lien mt-2 inline-flex min-h-9 items-center font-semibold">
            {tn('connexion')}
          </Link>
        </div>
      </Conteneur>
      <div className="border-t border-white/20">
        <Conteneur className="py-4 text-sm text-white/85">
          <p>
            <strong className="font-semibold text-white">{t('exempleTitre')}</strong> {t('exemple')}
          </p>
        </Conteneur>
      </div>
    </footer>
  );
}
