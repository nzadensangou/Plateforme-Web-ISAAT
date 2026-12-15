import Link from 'next/link';
import { Search, SearchX } from 'lucide-react';
import { PageTitre } from '@/components/espaces/page-titre';
import { Statut } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { communiques, cours, requetes, ressources } from '@/lib/data/etudiant';
import { correspond } from '@/lib/texte';

export const metadata = { title: 'Rechercher' };

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams;
  const requete = q.trim();

  const index = [
    ...communiques.map((c) => ({ type: 'Communiqué', titre: c.titre, extrait: c.corps, href: '/etudiant/communiques' })),
    ...[...new Set(cours.map((c) => c.matiere))].map((m) => ({ type: 'Emploi du temps', titre: m, extrait: 'Voir les horaires et les salles de cette matière.', href: '/etudiant/emploi-du-temps' })),
    ...requetes.map((r) => ({ type: 'Requête', titre: r.objet, extrait: r.type, href: '/etudiant/requetes' })),
    ...ressources.map((r) => ({ type: 'Ressource', titre: r.titre, extrait: r.matiere, href: '/etudiant/ressources' })),
  ];
  const resultats = requete ? index.filter((r) => correspond(`${r.titre} ${r.extrait}`, requete)) : [];

  return (
    <>
      <PageTitre titre="Rechercher" intro="Retrouvez un communiqué, une matière, une requête ou une ressource." />
      <form role="search" className="mb-6 max-w-2xl">
        <label htmlFor="q" className="mb-1 block font-semibold">Votre recherche</label>
        <div className="flex gap-2">
          <input id="q" name="q" type="search" defaultValue={requete} placeholder="Ex. : examen, salle, attestation"
            className="min-h-12 w-full rounded-md border border-ligne-forte bg-surface px-3 hover:border-encre" />
          <button type="submit" className={buttonClasses('primary', 'min-h-12')}><Search aria-hidden className="size-5" /> Rechercher</button>
        </div>
      </form>

      {requete && resultats.length > 0 && (
        <>
          <p aria-live="polite" className="mb-3 font-semibold">{resultats.length} résultat{resultats.length > 1 ? 's' : ''} pour « {requete} »</p>
          <ol className="max-w-3xl divide-y divide-ligne rounded-md border border-ligne bg-surface">
            {resultats.map((r, i) => (
              <li key={i} className="px-4 py-3">
                <Statut ton="neutre" sansIcone>{r.type}</Statut>
                <p className="mt-1 text-lg"><Link href={r.href} className="lien text-encre">{r.titre}</Link></p>
                <p className="line-clamp-2 text-discret">{r.extrait}</p>
              </li>
            ))}
          </ol>
        </>
      )}
      {requete && resultats.length === 0 && (
        <div className="max-w-2xl rounded-md border border-ligne bg-surface p-6">
          <p aria-live="polite" className="flex items-center gap-2 font-serif text-xl font-semibold"><SearchX aria-hidden className="size-6 text-discret" /> Aucun résultat pour « {requete} »</p>
          <p className="mt-2 text-discret">Vérifiez l’orthographe ou essayez un mot plus court, par exemple le nom d’une matière.</p>
        </div>
      )}
    </>
  );
}
