/** Note saisie par un enseignant : vide = non saisie, sinon un nombre de 0 à 20 (virgule acceptée). */
export function parseGrade(raw: string): number | null | "invalid" {
  const text = raw.trim().replace(",", ".");
  if (text === "") return null;
  if (!/^\d{1,2}(\.\d{1,2})?$/.test(text)) return "invalid";
  const value = Number(text);
  return value >= 0 && value <= 20 ? value : "invalid";
}
