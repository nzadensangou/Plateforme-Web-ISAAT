import { PageTitre } from '@/components/espaces/page-titre';
import { BoiteReception } from '@/components/features/boite-reception';

export const metadata = { title: 'Messages reçus' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Messages reçus" intro="Les messages envoyés depuis le formulaire de contact du site. Prenez-les en charge, répondez, puis marquez-les comme traités." />
      <BoiteReception mode="messages" />
    </>
  );
}
