import Link from 'next/link';
import { Lock } from 'lucide-react';
import { PageTitre, Panneau } from '@/components/espaces/page-titre';
import { Statut } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { dateAvecAnnee } from '@/lib/data/etudiant';
import { evaluations } from '@/lib/data/gestion';

export const metadata = { title: 'Tableau de bord' };

const statut = {
  a_saisir: <Statut ton="attente">Notes à saisir</Statut>,
  brouillon: <Statut ton="neutre">Brouillon</Statut>,
  soumise: <Statut ton="cours">Soumise — en attente de validation</Statut>,
  validee: <Statut ton="verrou">Validée — verrouillée</Statut>,
} as const;

export default function Page() {
  const aSaisir = evaluations.filter((e) => e.statut === 'a_saisir');
  return (
    <>
      <PageTitre titre="Bonjour Dr Atangana" intro="Vos évaluations et l’état de chaque saisie de notes." />
      {aSaisir.length > 0 && (
        <div className="mb-8 rounded-lg border border-ligne border-l-4 border-l-orange bg-surface p-5">
          <p className="font-serif text-xl font-semibold">{aSaisir.length} saisie de notes à faire</p>
          <p className="mt-1 text-discret">{aSaisir[0].type} — {aSaisir[0].matiere} ({aSaisir[0].classe}), à rendre avant le {dateAvecAnnee(aSaisir[0].echeance)}.</p>
          <Link href="/enseignant/saisie-notes" className={buttonClasses('primary', 'mt-3')}>Saisir les notes</Link>
        </div>
      )}
      <Panneau titre="Mes évaluations" id="evals">
        <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
          {evaluations.map((e) => (
            <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
              <span>
                <span className="block font-semibold">{e.matiere}</span>
                <span className="text-[0.9375rem] text-discret">{e.type} · {e.classe}</span>
              </span>
              <span className="flex items-center gap-2">
                {statut[e.statut]}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-start gap-2 text-[0.9375rem] text-discret">
          <Lock aria-hidden className="mt-0.5 size-4 shrink-0" />
          Une note validée est verrouillée. Pour la corriger, adressez une demande motivée à l’administration.
        </p>
      </Panneau>
    </>
  );
}
