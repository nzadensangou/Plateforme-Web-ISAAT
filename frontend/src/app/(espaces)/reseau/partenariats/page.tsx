import { PageTitre } from '@/components/espaces/page-titre';
import { PartenariatForm } from '@/components/features/partenariat-form';

export const metadata = { title: 'Partenariats' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Partenariats" intro="Une idée de collaboration académique ou industrielle ? Envoyez-la à la direction et suivez la réponse." />
      <PartenariatForm />
    </>
  );
}
