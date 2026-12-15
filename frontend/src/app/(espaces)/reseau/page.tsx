import { redirect } from 'next/navigation';
import { espaces } from '@/lib/espaces';

export default function Index() {
  redirect(espaces.reseau.items[0].href);
}
