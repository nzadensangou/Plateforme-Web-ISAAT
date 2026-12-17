import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LogIn, GraduationCap } from "lucide-react";

import { Logo } from "@/components/site/Logo";
import { Container, PageHero, CtaBand } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/espace-etudiant/")({
  head: () => ({
    meta: [
      ...pageMeta(
        "Espace étudiant : connexion",
        "Access to ISSAT student space. Redirects to centralized login page.",
      ),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  // Redirect to centralized login with return path
  const handleLogin = () => {
    void navigate({ to: "/connexion", search: { redirect: "/espace-etudiant/tableau-de-bord" } });
  };

  return (
    <div className="min-h-screen bg-secondary">
      <header className="border-b border-border bg-background">
        <Container className="flex min-h-16 items-center justify-between gap-4 px-5">
          <Link to="/" aria-label={t("ISSAT, retour au site", "ISSAT, back to site")}>
            <Logo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />{" "}
            {t("Retour au site", "Back to site")}
          </Link>
        </Container>
      </header>

      <Container className="flex flex-col items-center justify-center py-16 lg:py-24 px-5">
        <div className="w-full max-w-md text-center">
          <div className="flex size-16 mx-auto items-center justify-center rounded-full bg-brand/10 text-brand-ink mb-6">
            <GraduationCap aria-hidden="true" className="size-8" />
          </div>

          <h1 className="font-display text-4xl font-medium tracking-tight">
            {t("Espace étudiant", "Student space")}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            {t(
              "Accédez à votre emploi du temps, vos notes, vos documents et vos inscriptions.",
              "Access your schedule, grades, documents and registrations.",
            )}
          </p>

          <div className="mt-8 space-y-4">
            <Button onClick={handleLogin} size="xl" className="w-full font-semibold">
              <LogIn className="mr-2 size-4" aria-hidden="true" />
              {t("Se connecter à mon espace", "Log in to my space")}
            </Button>

            <Button asChild variant="outline" className="w-full border-foreground/40" size="lg">
              <Link to="/admissions">{t("Candidater à l'ISSAT", "Apply to ISSAT")}</Link>
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            {t(
              "Vous serez redirigé vers la page de connexion centralisée de l'institut.",
              "You will be redirected to the institute's centralized login page.",
            )}
          </p>
        </div>
      </Container>

      <CtaBand
        title={t("Besoin d'aide ?", "Need help?")}
        text={t(
          "Contactez la scolarité ou le service informatique pour toute difficulté d'accès.",
          "Contact student affairs or IT services for any access difficulties.",
        )}
      >
        <Button asChild variant="inverse" size="xl">
          <Link to="/contact" search={{ objet: "scolarite" }}>
            {t("Contacter la scolarité", "Contact student affairs")}
          </Link>
        </Button>
      </CtaBand>
    </div>
  );
}
