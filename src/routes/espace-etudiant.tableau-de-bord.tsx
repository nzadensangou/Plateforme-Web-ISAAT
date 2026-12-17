import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CalendarDays, Download, FileText, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/site/Logo";
import { Container, DemoNotice } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { DEMO_DOCUMENTS, DEMO_GRADES, DEMO_SCHEDULE, DEMO_STUDENT } from "@/data/content";
import { DEMO_SESSION_KEY } from "@/lib/demo-auth";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/espace-etudiant/tableau-de-bord")({
  head: () => ({
    meta: [
      ...pageMeta(
        "Espace étudiant : tableau de bord",
        "ISSAT student demo dashboard: schedule, grades and documents.",
      ),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardPage,
});

const fr = (n: number) => n.toFixed(1).replace(".", ",");
const cardClass = "border border-border bg-card p-6 sm:p-8";

function DashboardPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(DEMO_SESSION_KEY)) setReady(true);
    else void navigate({ to: "/espace-etudiant", replace: true });
  }, [navigate]);

  if (!ready) {
    return (
      <p role="status" className="p-10 text-center text-muted-foreground">
        {t("Chargement de votre espace…", "Loading your space…")}
      </p>
    );
  }

  const totalCoef = DEMO_GRADES.reduce((sum, g) => sum + g.coef, 0);
  const average = DEMO_GRADES.reduce((sum, g) => sum + g.grade * g.coef, 0) / totalCoef;
  const next = DEMO_SCHEDULE[0];
  const logout = () => {
    window.sessionStorage.removeItem(DEMO_SESSION_KEY);
    void navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen bg-secondary">
      <header className="border-b border-border bg-background">
        <Container className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <Link to="/" aria-label={t("ISSAT, retour au site", "ISSAT, back to site")}>
            <Logo />
          </Link>
          <div className="flex items-center gap-3">
            <p className="hidden text-right text-sm sm:block">
              <span className="block font-semibold">{DEMO_STUDENT.name}</span>
              <span className="text-muted-foreground">{DEMO_STUDENT.programme}</span>
            </p>
            <Button variant="outline" className="h-11 border-foreground/40" onClick={logout}>
              <LogOut aria-hidden="true" /> {t("Se déconnecter", "Log out")}
            </Button>
          </div>
        </Container>
      </header>

      <Container className="py-10 lg:py-14">
        <DemoNotice>
          {t(
            "Espace de démonstration ISSAT : l'étudiante, les cours, les notes et les documents sont fictifs.",
            "ISSAT demo space: the student, courses, grades and documents are fictional.",
          )}
        </DemoNotice>
        <h1 className="mt-8 font-display text-4xl font-medium tracking-tight">
          {t("Bonjour Nadège", "Hello Nadège")}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {t(DEMO_STUDENT.programme, DEMO_STUDENT.programme)} ·{" "}
          {t(DEMO_STUDENT.group, DEMO_STUDENT.group)} · N° {t("étudiant", "student")}{" "}
          {DEMO_STUDENT.number}
        </p>

        <nav
          aria-label={t("Dans cette page", "In this page")}
          className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold"
        >
          <a
            href="#emploi-du-temps"
            className="underline decoration-brand decoration-2 underline-offset-4"
          >
            {t("Emploi du temps", "Schedule")}
          </a>
          <a href="#notes" className="underline decoration-brand decoration-2 underline-offset-4">
            {t("Notes", "Grades")}
          </a>
          <a
            href="#documents"
            className="underline decoration-brand decoration-2 underline-offset-4"
          >
            {t("Documents", "Documents")}
          </a>
        </nav>

        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className={cardClass}>
            <dt className="text-sm text-muted-foreground">{t("Prochain cours", "Next class")}</dt>
            <dd className="mt-2 font-display text-xl font-medium">
              {next ? next.course : t("Aucun", "None")}
            </dd>
            {next ? (
              <dd className="mt-1 text-sm text-muted-foreground">
                {next.day}, {next.time}
              </dd>
            ) : null}
          </div>
          <div className={cardClass}>
            <dt className="text-sm text-muted-foreground">
              {t("Moyenne du semestre", "Semester average")}
            </dt>
            <dd className="mt-2 font-display text-3xl font-medium">{fr(average)} / 20</dd>
          </div>
          <div className={cardClass}>
            <dt className="text-sm text-muted-foreground">
              {t("Documents disponibles", "Available documents")}
            </dt>
            <dd className="mt-2 font-display text-3xl font-medium">{DEMO_DOCUMENTS.length}</dd>
          </div>
        </dl>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section id="emploi-du-temps" aria-labelledby="titre-edt" className={cardClass}>
            <h2
              id="titre-edt"
              className="flex items-center gap-3 font-display text-2xl font-medium"
            >
              <CalendarDays aria-hidden="true" className="size-5 text-brand-ink" />{" "}
              {t("Emploi du temps de la semaine", "Weekly schedule")}
            </h2>
            <ul className="mt-6 divide-y divide-border">
              {DEMO_SCHEDULE.map((slot) => (
                <li
                  key={`${slot.day}-${slot.time}`}
                  className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr]"
                >
                  <p className="text-sm text-muted-foreground">
                    {slot.day}
                    <br />
                    {slot.time}
                  </p>
                  <div>
                    <p className="font-semibold">{slot.course}</p>
                    <p className="text-sm text-muted-foreground">
                      {t(slot.kind, slot.kind)} · {t(slot.room, slot.room)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <div className="grid content-start gap-6">
            <section id="notes" aria-labelledby="titre-notes" className={cardClass}>
              <h2 id="titre-notes" className="font-display text-2xl font-medium">
                {t("Notes du semestre 1", "Semester 1 grades")}
              </h2>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th scope="col" className="py-2 pr-4 font-medium">
                        {t("Matière", "Subject")}
                      </th>
                      <th scope="col" className="py-2 pr-4 text-right font-medium">
                        {t("Coefficient", "Coefficient")}
                      </th>
                      <th scope="col" className="py-2 text-right font-medium">
                        {t("Note sur 20", "Grade out of 20")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {DEMO_GRADES.map((g) => (
                      <tr key={g.course} className="border-b border-border">
                        <th scope="row" className="py-3 pr-4 font-medium">
                          {t(g.course, g.course)}
                        </th>
                        <td className="py-3 pr-4 text-right">{g.coef}</td>
                        <td className="py-3 text-right font-semibold">{fr(g.grade)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row" colSpan={2} className="pt-3 font-semibold">
                        {t("Moyenne pondérée", "Weighted average")}
                      </th>
                      <td className="pt-3 text-right font-semibold">{fr(average)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </section>

            <section id="documents" aria-labelledby="titre-docs" className={cardClass}>
              <h2 id="titre-docs" className="font-display text-2xl font-medium">
                {t("Documents", "Documents")}
              </h2>
              <ul className="mt-6 divide-y divide-border">
                {DEMO_DOCUMENTS.map((doc) => (
                  <li
                    key={doc.name}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4"
                  >
                    <div className="flex min-w-0 gap-3">
                      <FileText
                        aria-hidden="true"
                        className="mt-0.5 size-5 shrink-0 text-brand-ink"
                      />
                      <div className="min-w-0">
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {t(doc.kind, doc.kind)} · {doc.date}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="h-11 border-foreground/40"
                      aria-label={t(`Télécharger : ${doc.name}`, `Download: ${doc.name}`)}
                      onClick={() =>
                        toast.info(t("Document de démonstration", "Demo document"), {
                          description: t(
                            "Aucun fichier réel n'est associé à cet espace.",
                            "No real file is associated with this space.",
                          ),
                        })
                      }
                    >
                      <Download aria-hidden="true" />{" "}
                      <span className="hidden sm:inline">{t("Télécharger", "Download")}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </Container>
    </div>
  );
}
