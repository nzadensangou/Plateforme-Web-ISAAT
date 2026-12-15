export const dateCourte = (iso: string | null, langue: string) =>
  iso ? new Date(iso).toLocaleDateString(langue === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
export const dateHeure = (iso: string | null, langue: string) =>
  iso ? new Date(iso).toLocaleString(langue === 'en' ? 'en-GB' : 'fr-FR', { dateStyle: 'medium', timeStyle: 'short' }) : ''
