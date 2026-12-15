import { EspaceShell } from '@/components/espaces/espace-shell';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <EspaceShell role="enseignant">{children}</EspaceShell>;
}
