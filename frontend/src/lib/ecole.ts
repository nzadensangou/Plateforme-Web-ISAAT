import type { L } from './localized';

/**
 * Identité de l'école — DONNÉES D'EXEMPLE.
 * Remplacer ici le nom complet, la ville et les coordonnées réelles.
 */
export const ecole = {
  nom: 'ISSAT',
  descripteur: { fr: 'École supérieure d’ingénieurs', en: 'Graduate school of engineering' } as L,
  ville: 'Yaoundé',
  adresse: 'BP 0000, Yaoundé, Cameroun',
  telephone: '+237 600 00 00 00',
  email: 'contact@issat.example',
  horaires: {
    fr: 'Du lundi au vendredi, de 8 h à 16 h',
    en: 'Monday to Friday, 8 am to 4 pm',
  } as L,
};
