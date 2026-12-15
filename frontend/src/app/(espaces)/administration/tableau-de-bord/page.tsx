import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageTitre, Panneau } from '@/components/espaces/page-titre';
import { Alert } from '@/components/ui/alert';
import { messages, requetesAdmin, soumissions } from '@/lib/data/gestion';

export const metadata = { title: 'Tableau de bord' };

export default function Page() {
  const taches = [
    { href: '/administration/validation-notes', n: soumissions.filter((s) => s.statut === 'attente').length, titre: 'lots de notes à valider', detail: 'Soumis par les enseignants' },
    { href: '/administration/messages', n: messages.filter((m) => m.statut === 'nouveau').length, titre: 'nouveaux messages', detail: 'Reçus par le formulaire de contact' },
    { href: '/administration/requetes', n: requetesAdmin.filter((r) => r.statut === 'envoyee').length, titre: 'requêtes à prendre en charge', detail: 'Déposées par les étudiants' },
  ];
  return (
    <>
      <PageTitre titre="Bonjour Mme Eyenga" intro="Ce qui attend votre attention, par ordre d’urgence." />
      <Alert ton="erreur" titre="1 conflit de salle dans l’emploi du temps" className="mb-8">
        La salle B03 est réservée deux fois mardi à 14 h. <Link href="/administration/emplois-du-temps" className="lien font-semibold">Résoudre le conflit</Link>
      </Alert>
      <Panneau titre="À traiter" id="traiter">
        <ul className="divide-y divide-ligne rounded-md border border-ligne bg-surface">
          {taches.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="group flex min-h-20 items-center gap-4 px-4 py-3 hover:bg-bleu-pale/60">
                <span className="w-12 text-center font-serif text-4xl font-semibold text-orange">{t.n}</span>
                <span className="flex-1">
                  <span className="block text-lg font-semibold text-bleu underline-offset-4 group-hover:underline">{t.titre}</span>
                  <span className="text-[0.9375rem] text-discret">{t.detail}</span>
                </span>
                <ArrowRight aria-hidden className="size-6 text-bleu" />
              </Link>
            </li>
          ))}
        </ul>
      </Panneau>
      <Panneau titre="Publier sur le site" id="publier" className="mt-10">
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          <li><Link href="/administration/actualites" className="lien inline-flex min-h-11 items-center">Actualités et avis</Link></li>
          <li><Link href="/administration/concours" className="lien inline-flex min-h-11 items-center">Informations du concours</Link></li>
          <li><Link href="/administration/emplois-du-temps" className="lien inline-flex min-h-11 items-center">Emplois du temps</Link></li>
        </ul>
      </Panneau>
    </>
  );
}
