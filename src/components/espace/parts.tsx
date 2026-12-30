import type { ReactNode } from "react";

import { Container, DemoNotice } from "@/components/site/primitives";
import { useLanguage } from "@/lib/language-context";

export const panelClass = "border border-border bg-card p-5 sm:p-7";
export const thClass = "py-2 pr-4 font-medium text-muted-foreground";
export const tdClass = "py-3 pr-4";

/** Gabarit d'une page d'espace privé : titre, phrase d'aide, rappel « démonstration », contenu. */
export function SpacePage({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <Container className="py-8 lg:py-12">
      <h1 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">{title}</h1>
      {lead ? <p className="mt-2 max-w-2xl text-muted-foreground">{lead}</p> : null}
      <DemoNotice className="mt-6">
        {t(
          "Données de démonstration : personnes, cours, notes et documents sont fictifs. Rien n'est enregistré.",
          "Demo data: people, courses, grades and documents are fictional. Nothing is saved.",
        )}
      </DemoNotice>
      <div className="mt-8">{children}</div>
    </Container>
  );
}

export type Slot = { day: string; time: string; course: string; kind: string; room: string };

export function ScheduleList({ slots }: { slots: readonly Slot[] }) {
  return (
    <ul className="divide-y divide-border">
      {slots.map((slot) => (
        <li key={`${slot.day}-${slot.time}`} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr]">
          <p className="text-sm text-muted-foreground">
            {slot.day}
            <br />
            {slot.time}
          </p>
          <div>
            <p className="font-semibold">{slot.course}</p>
            <p className="text-sm text-muted-foreground">
              {slot.kind} · {slot.room}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Carte de synthèse d'un tableau de bord. */
export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
}) {
  return (
    <div className={panelClass}>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-2 font-display text-2xl font-medium">{value}</dd>
      {hint ? <dd className="mt-1 text-sm text-muted-foreground">{hint}</dd> : null}
    </div>
  );
}
