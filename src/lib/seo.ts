/** Balises communes d'une page : titre, description et aperçu de partage. */
export function pageMeta(title: string, description: string) {
  const fullTitle = `${title} | ISSAT`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
