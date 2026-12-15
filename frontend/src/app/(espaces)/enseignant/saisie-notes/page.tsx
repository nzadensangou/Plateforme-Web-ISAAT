import { PageTitre } from '@/components/espaces/page-titre';
import { SaisieNotes } from '@/components/features/saisie-notes';

export const metadata = { title: 'Saisie des notes' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Saisie des notes" intro="Saisissez les notes de votre matière. Votre travail est enregistré automatiquement tant que vous n’avez pas soumis." />
      <SaisieNotes />
    </>
  );
}
