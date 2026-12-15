import { ExternalLink } from 'lucide-react';
import { PageTitre } from '@/components/espaces/page-titre';
import { Alert } from '@/components/ui/alert';
import { ressources } from '@/lib/data/etudiant';

export const metadata = { title: 'Ressources de cours' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Ressources de cours" intro="Les supports de cours sont sur la plateforme Moodle de l’école. Chaque lien ouvre la page du cours dans un nouvel onglet." />
      <Alert ton="info" titre="Liens d’exemple" className="mb-6">Dans cette maquette, les liens Moodle pointent vers une adresse fictive.</Alert>
      <ul className="max-w-3xl divide-y divide-ligne rounded-md border border-ligne bg-surface">
        {ressources.map((r) => (
          <li key={r.id}>
            <a
              href={`https://moodle.example/course/view.php?id=${r.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-16 items-center justify-between gap-4 px-4 py-3 hover:bg-bleu-pale/60"
            >
              <span>
                <span className="block text-sm text-discret">{r.matiere}</span>
                <span className="block text-lg font-semibold text-bleu underline-offset-4 group-hover:underline">{r.titre}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-bleu">
                Moodle <ExternalLink aria-hidden className="size-4" />
                <span className="sr-only">(s’ouvre dans un nouvel onglet)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
