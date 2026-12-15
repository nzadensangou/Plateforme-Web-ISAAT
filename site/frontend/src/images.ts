import type { TypePublication } from './api'

export const couverture = (t: TypePublication) => `/images/type-${t}.svg`
export const imageDepartement = (nom: string) =>
  nom.toLowerCase().includes('gestion') ? '/images/dep-gestion.svg' : '/images/dep-informatique.svg'
