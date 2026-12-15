import { EtatsDemo } from '@/components/features/etats-demo';

export const metadata = { title: 'États de l’interface' };

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 md:py-12">
      <a href="/fr" className="lien inline-flex min-h-11 items-center">Retour au site public</a>
      <h1 className="mt-2 text-[1.75rem] md:text-4xl">États de l’interface</h1>
      <p className="mb-8 mt-2 max-w-2xl text-lg text-discret">Comment l’interface réagit quand elle charge, quand il n’y a rien à afficher, quand une erreur survient ou que le réseau coupe. Page de référence pour le rapport d’IHM.</p>
      <EtatsDemo />
    </main>
  );
}
