import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { PageTitre } from '@/components/espaces/page-titre';
import { Statut } from '@/components/ui/badge';
import { dateAvecAnnee, fmt } from '@/lib/data/etudiant';
import { estAnomalie, soumissions, statistiques } from '@/lib/data/gestion';

export const metadata = { title: 'Validation des notes' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Validation des notes" intro="Les notes soumises par les enseignants. Contrôlez, puis validez : la note est alors publiée et verrouillée." />
      <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
        {soumissions.map((s) => {
          const st = statistiques(s.notes);
          const nb = s.notes.filter((n) => estAnomalie(n, st.moyenne)).length;
          return (
            <li key={s.id}>
              <Link href={`/administration/validation-notes/${s.id}`} className="group flex min-h-20 items-center justify-between gap-4 px-4 py-3 hover:bg-vert-pale/60">
                <span className="min-w-0">
                  <span className="block text-sm text-discret">{s.type} · {s.classe} · {s.enseignant}</span>
                  <span className="block text-lg font-semibold text-vert underline-offset-4 group-hover:underline">{s.matiere}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem]">
                    <span>Soumis le {dateAvecAnnee(s.soumisLe)}</span>
                    <span>Moyenne {fmt(st.moyenne)}</span>
                    {s.statut === 'attente' ? <Statut ton="attente">À valider</Statut> : <Statut ton="verrou">Validée</Statut>}
                    {nb > 0 && s.statut === 'attente' && <Statut ton="refus">{nb} note à vérifier</Statut>}
                  </span>
                </span>
                <ChevronRight aria-hidden className="size-6 shrink-0 text-vert" />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
