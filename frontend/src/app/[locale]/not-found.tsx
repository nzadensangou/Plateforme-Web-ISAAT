import { getTranslations } from 'next-intl/server';
import { Conteneur } from '@/components/layout/conteneur';
import { ButtonLink } from '@/components/ui/button-link';

export default async function NotFound() {
  const t = await getTranslations('introuvable');
  return (
    <Conteneur className="py-16 md:py-24">
      <p className="text-sm font-bold uppercase tracking-wider text-orange">{t('code')}</p>
      <h1 className="mt-2 max-w-2xl">{t('titre')}</h1>
      <p className="mt-3 max-w-xl text-lg text-discret">{t('texte')}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href="/">{t('accueil')}</ButtonLink>
        <ButtonLink href="/recherche" variant="secondary">{t('rechercher')}</ButtonLink>
        <ButtonLink href="/contact" variant="quiet">{t('contact')}</ButtonLink>
      </div>
    </Conteneur>
  );
}
