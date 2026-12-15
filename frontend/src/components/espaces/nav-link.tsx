'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell, BookOpen, Briefcase, CalendarCheck, CalendarDays, ClipboardCheck, ClipboardList, Ellipsis, FilePenLine,
  GraduationCap, Handshake, Inbox, LayoutDashboard, Megaphone, Newspaper, Search, Trophy, Users, UsersRound,
  type LucideIcon,
} from 'lucide-react';
import type { IconeNom } from '@/lib/espaces';
import { cn } from '@/lib/cn';

const icones: Record<IconeNom, LucideIcon> = {
  tableau: LayoutDashboard,
  planning: CalendarDays,
  notes: GraduationCap,
  communiques: Bell,
  requetes: ClipboardList,
  ressources: BookOpen,
  recherche: Search,
  offres: Briefcase,
  saisie: FilePenLine,
  validation: ClipboardCheck,
  actualites: Newspaper,
  concours: Trophy,
  messages: Inbox,
  utilisateurs: UsersRound,
  annuaire: Users,
  evenements: CalendarCheck,
  partenariats: Handshake,
  plus: Ellipsis,
};
void Megaphone;

export function NavLink({
  href, label, icone, variante,
}: { href: string; label: string; icone: IconeNom; variante: 'lateral' | 'bas' }) {
  const pathname = usePathname();
  const actif = pathname === href || pathname.startsWith(href + '/');
  const Icone = icones[icone];

  return (
    <Link
      href={href}
      aria-current={actif ? 'page' : undefined}
      className={cn(
        variante === 'lateral' &&
          cn(
            'flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-base font-semibold',
            actif ? 'bg-vert text-white' : 'text-encre hover:bg-vert-pale',
          ),
        variante === 'bas' &&
          cn(
            'flex min-h-16 flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-center text-[0.8125rem] font-semibold leading-tight',
            actif ? 'text-vert' : 'text-discret',
          ),
      )}
    >
      <span className={cn(variante === 'bas' && 'rounded-full px-4 py-0.5', variante === 'bas' && actif && 'bg-vert-pale')}>
        <Icone aria-hidden className={cn(variante === 'bas' ? 'size-6' : 'size-5 shrink-0')} />
      </span>
      <span>{label}</span>
    </Link>
  );
}
