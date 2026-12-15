import Link from 'next/link';
import { ArrowRight, DoorOpen, MapPin, User } from 'lucide-react';
import { PageTitre, Panneau } from '@/components/espaces/page-titre';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import {
  communiques, cours, fmt, heureFr, maintenant, prochainCours, profil, requetes, semestres, dateCourte,
} from '@/lib/data/etudiant';

export const metadata = { title: 'Tableau de bord' };

const libStatut = { envoyee: 'Envoyée', en_cours: 'En cours', traitee: 'Traitée', rejetee: 'Rejetée' } as const;
const tonStatut = { envoyee: 'neutre', en_cours: 'cours', traitee: 'ok', rejetee: 'refus' } as const;

export default function TableauDeBord() {
  const prochain = prochainCours();
  const alertes = cours.filter((c) => (c.changement || c.report) && c.jour >= maintenant.jour);
  const nonLus = communiques.filter((c) => !c.lu);
  const notes = semestres[0].lignes.filter((l) => l.cc !== null && l.statut === 'validee').slice(0, 3);
  const enCours = requetes.filter((r) => r.statut === 'envoyee' || r.statut === 'en_cours');

  return (
    <>
      <PageTitre titre={`Bonjour ${profil.prenom}`} intro={`${profil.filiere} · ${profil.niveau} · matricule ${profil.matricule} · ${maintenant.libelle}`} />

      {alertes.length > 0 && (
        <section aria-labelledby="alertes" className="mb-8">
          <h2 id="alertes" className="mb-3 text-xl">À savoir cette semaine</h2>
          <div className="space-y-3">
            {alertes.map((c) =>
              c.changement ? (
                <Alert key={c.id} ton="attention" titre={`Salle changée : ${c.matiere}`}>
                  {c.jour === maintenant.jour ? 'Aujourd’hui' : jourLib(c.jour)}, {heureFr(c.debut)} — nouvelle salle <strong>{c.salle}</strong> (avant : {c.changement.ancienneSalle}).
                </Alert>
              ) : (
                <Alert key={c.id} ton="erreur" titre={`Cours reporté : ${c.matiere}`}>
                  {c.report!.motif}. Nouvelle date : <strong>{c.report!.nouvelle}</strong>.
                </Alert>
              ),
            )}
          </div>
        </section>
      )}

      <div className="grid gap-8 xl:grid-cols-[1.15fr_1fr] xl:gap-10">
        <div className="min-w-0 space-y-8">
          <Panneau titre="Prochain cours" id="prochain" action={<Link href="/etudiant/emploi-du-temps" className="lien inline-flex min-h-11 items-center">Voir tout l’emploi du temps</Link>}>
            {prochain ? (
              <div className="rounded-lg border border-ligne border-l-4 border-l-vert bg-surface p-5">
                <p className="font-serif text-3xl font-semibold text-vert">
                  {heureFr(prochain.debut)} – {heureFr(prochain.fin)}
                </p>
                <p className="mt-1 text-xl font-semibold">{prochain.matiere} <span className="text-base font-normal text-discret">({prochain.type})</span></p>
                <ul className="mt-3 space-y-1.5">
                  <li className="flex items-center gap-2"><MapPin aria-hidden className="size-5 text-vert" /> Salle <strong>{prochain.salle}</strong>
                    {prochain.changement && <Statut ton="attente">Salle changée — avant : {prochain.changement.ancienneSalle}</Statut>}
                  </li>
                  <li className="flex items-center gap-2"><User aria-hidden className="size-5 text-vert" /> {prochain.enseignant}</li>
                </ul>
              </div>
            ) : (
              <p className="rounded-lg border border-ligne bg-surface p-5">Plus de cours aujourd’hui.</p>
            )}
          </Panneau>

          <Panneau titre={`Communiqués non lus (${nonLus.length})`} id="communiques" action={<Link href="/etudiant/communiques" className="lien inline-flex min-h-11 items-center">Tous les communiqués</Link>}>
            <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
              {nonLus.map((c) => (
                <li key={c.id}>
                  <Link href="/etudiant/communiques" className="block px-4 py-3 hover:bg-vert-pale/60">
                    <span className="block text-sm text-discret">{dateCourte(c.date)} · {c.categorie}</span>
                    <span className="block font-semibold">{c.titre}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Panneau>
        </div>

        <div className="min-w-0 space-y-8">
          <Panneau titre="Dernières notes" id="notes" action={<Link href="/etudiant/notes" className="lien inline-flex min-h-11 items-center">Toutes mes notes</Link>}>
            <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
              {notes.map((l) => (
                <li key={l.matiere} className="flex items-center justify-between gap-3 px-4 py-3">
                  <span>
                    <span className="block font-semibold">{l.matiere}</span>
                    <span className="text-sm text-discret">Contrôle continu · coefficient {l.coef}</span>
                  </span>
                  <span className="font-serif text-2xl font-semibold text-vert">{fmt(l.cc!)}<span className="text-base text-discret"> /20</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-discret">Seules les notes validées par l’administration sont affichées.</p>
          </Panneau>

          <Panneau titre="Mes requêtes en cours" id="requetes" action={<Link href="/etudiant/requetes" className="lien inline-flex min-h-11 items-center">Suivre mes requêtes</Link>}>
            {enCours.length > 0 ? (
              <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
                {enCours.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                    <span className="font-semibold">{r.objet}</span>
                    <Statut ton={tonStatut[r.statut]}>{libStatut[r.statut]}</Statut>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-md border border-ligne bg-surface p-4">Aucune requête en cours.</p>
            )}
            <Link href="/etudiant/requetes" className={buttonClasses('secondary', 'mt-3')}>
              Faire une nouvelle requête <ArrowRight aria-hidden className="size-5" />
            </Link>
          </Panneau>

          <Panneau titre="Ressources de cours" id="moodle">
            <a href="https://moodle.example/" target="_blank" rel="noopener noreferrer" className={buttonClasses('secondary')}>
              <DoorOpen aria-hidden className="size-5" /> Ouvrir Moodle <span className="sr-only">(s’ouvre dans un nouvel onglet)</span>
            </a>
          </Panneau>
        </div>
      </div>
    </>
  );
}

function jourLib(j: number) {
  return ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'][j].toLowerCase();
}
