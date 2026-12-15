/** Minuscules sans accents : « Génie » et « genie » se trouvent mutuellement. */
export function normaliser(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, ' ');
}

export function correspond(texte: string, requete: string): boolean {
  const base = normaliser(texte);
  return normaliser(requete)
    .split(/\s+/)
    .filter(Boolean)
    .every((mot) => base.includes(mot));
}
