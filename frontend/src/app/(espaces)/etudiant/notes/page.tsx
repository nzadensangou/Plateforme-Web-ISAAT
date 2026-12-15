import { CircleHelp } from 'lucide-react';
import { PageTitre, Panneau } from '@/components/espaces/page-titre';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { Tableau, td, th } from '@/components/ui/tableau';
import { fmt, moyenneMatiere, moyenneSemestre, semestres } from '@/lib/data/etudiant';

export const metadata = { title: 'Mes notes' };

export default function Notes() {
  return (
    <>
      <PageTitre titre="Mes notes" intro="Seules les notes validées par l’administration sont publiées. Une note en attente n’est pas encore visible." />

      <Alert ton="info" titre="Comment est calculée une moyenne ?" className="mb-8">
        Moyenne d’une matière = 40 % contrôle continu + 60 % examen. La moyenne du semestre tient compte des coefficients.
      </Alert>

      <div className="space-y-10">
        {semestres.map((s) => {
          const moy = moyenneSemestre(s.lignes);
          const complet = s.lignes.every((l) => l.examen !== null);
          return (
            <Panneau
              key={s.id}
              id={`sem-${s.id}`}
              titre={s.titre}
              action={
                moy !== null ? (
                  <p className="font-semibold">Moyenne du semestre : <span className="font-serif text-2xl text-vert">{fmt(moy)}</span> /20</p>
                ) : undefined
              }
            >
              <p className="mb-3 text-discret">{s.note}</p>

              <Tableau legende={s.titre} className="hidden md:block">
                <thead>
                  <tr>
                    <th scope="col" className={th}>Matière</th>
                    <th scope="col" className={`${th} text-right`}>Coef.</th>
                    <th scope="col" className={`${th} text-right`}>CC</th>
                    {complet && <th scope="col" className={`${th} text-right`}>Examen</th>}
                    {complet && <th scope="col" className={`${th} text-right`}>Moyenne</th>}
                    <th scope="col" className={th}>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {s.lignes.map((l) => {
                    const visible = l.statut === 'validee';
                    return (
                      <tr key={l.matiere}>
                        <th scope="row" className={`${td} font-semibold`}>{l.matiere}</th>
                        <td className={`${td} text-right tabular-nums`}>{l.coef}</td>
                        <td className={`${td} text-right tabular-nums`}>{visible && l.cc !== null ? fmt(l.cc) : '—'}</td>
                        {complet && <td className={`${td} text-right tabular-nums`}>{visible && l.examen !== null ? fmt(l.examen) : '—'}</td>}
                        {complet && <td className={`${td} text-right font-semibold tabular-nums`}>{visible && moyenneMatiere(l) !== null ? fmt(moyenneMatiere(l)!) : '—'}</td>}
                        <td className={td}>
                          {visible ? <Statut ton="ok">Validée</Statut> : <Statut ton="attente">En attente de validation</Statut>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Tableau>

              <ul className="space-y-2 md:hidden">
                {s.lignes.map((l) => {
                  const visible = l.statut === 'validee';
                  return (
                    <li key={l.matiere} className="rounded-md border border-ligne bg-surface p-3">
                      <p className="font-semibold">{l.matiere} <span className="font-normal text-discret">· coef. {l.coef}</span></p>
                      <p className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span>CC : <strong>{visible && l.cc !== null ? fmt(l.cc) : '—'}</strong></span>
                        {complet && <span>Examen : <strong>{visible && l.examen !== null ? fmt(l.examen) : '—'}</strong></span>}
                        {complet && <span>Moyenne : <strong>{visible && moyenneMatiere(l) !== null ? fmt(moyenneMatiere(l)!) : '—'}</strong></span>}
                      </p>
                      <p className="mt-2">{visible ? <Statut ton="ok">Validée</Statut> : <Statut ton="attente">En attente de validation</Statut>}</p>
                    </li>
                  );
                })}
              </ul>
            </Panneau>
          );
        })}
      </div>

      <p className="mt-8 flex items-start gap-2 text-discret">
        <CircleHelp aria-hidden className="mt-1 size-5 shrink-0" />
        <span>Une note vous semble erronée ? Déposez une requête « Contestation de note » depuis la rubrique Mes requêtes.</span>
      </p>
    </>
  );
}
