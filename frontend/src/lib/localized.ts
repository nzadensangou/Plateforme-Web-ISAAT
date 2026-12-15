export type Loc = 'fr' | 'en';
export type L = { fr: string; en: string };

/** Choisit le texte dans la langue demandée. */
export function t(text: L, locale: string): string {
  return locale === 'en' ? text.en : text.fr;
}

/** Date lisible, fixe (pas de dépendance à l'heure du serveur). */
export function dateLongue(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso + 'T00:00:00Z'));
}

export function fcfa(montant: number, locale: string): string {
  const n = new Intl.NumberFormat(locale === 'en' ? 'en-GB' : 'fr-FR').format(montant);
  return locale === 'en' ? `${n} FCFA` : `${n} FCFA`;
}

/** « 20 – 21 juillet 2027 » ou « 15 mars 2027 » */
export function plage(debut: string, fin: string | null, locale: string): string {
  if (!fin) return dateLongue(debut, locale);
  const d = new Date(debut + 'T00:00:00Z');
  const f = new Date(fin + 'T00:00:00Z');
  const lang = locale === 'en' ? 'en-GB' : 'fr-FR';
  if (d.getUTCMonth() === f.getUTCMonth() && d.getUTCFullYear() === f.getUTCFullYear()) {
    const mois = new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(f);
    return `${d.getUTCDate()} – ${f.getUTCDate()} ${mois}`;
  }
  return `${dateLongue(debut, locale)} – ${dateLongue(fin, locale)}`;
}
