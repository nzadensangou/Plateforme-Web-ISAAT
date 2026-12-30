import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { BookOpen, Eye, EyeOff, LogIn, Lock, GraduationCap, Briefcase, User } from "lucide-react";
import { useState, FormEvent } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/site/Logo";
import {
  Container,
  DemoNotice,
  PageHero,
  SectionHeading,
  CtaBand,
} from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DEMO_ACCOUNTS,
  DEMO_SESSION_KEY,
  checkDemoLogin,
  resolveDestination,
} from "@/lib/demo-auth";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/connexion")({
  validateSearch: z.object({ redirect: z.string().optional() }),
  head: () => ({
    meta: pageMeta(
      "Connexion",
      "Page de connexion commune aux espaces étudiant, enseignant et administration de l'ISSAT. Comptes de démonstration fournis.",
    ),
  }),
  component: ConnexionPage,
});

const roleIcons = {
  etudiant: GraduationCap,
  enseignant: BookOpen,
  administration: Briefcase,
};

function ConnexionPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { redirect } = Route.useSearch();
  const [identifiant, setIdentifiant] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    identifiant?: string | undefined;
    motDePasse?: string | undefined;
    compte?: string | undefined;
  }>({});

  const roleLabels = {
    etudiant: t("Étudiant", "Student"),
    enseignant: t("Enseignant", "Teacher"),
    administration: t("Administration", "Administration"),
  };

  const roleDescriptions = {
    etudiant: t(
      "Emploi du temps, notes, documents, inscriptions",
      "Schedule, grades, documents, registrations",
    ),
    enseignant: t(
      "Enseignements, listes d'étudiants, saisie des notes, ressources",
      "Courses, student lists, grade entry, resources",
    ),
    administration: t(
      "Gestion des étudiants, enseignants, formations, admissions, actualités",
      "Students, teachers, programs, admissions and news management",
    ),
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const { errors: loginErrors, account } = checkDemoLogin(identifiant, motDePasse);

    if (Object.keys(loginErrors).length > 0) {
      setErrors(loginErrors);
      setIsLoading(false);
      return;
    }

    // Store session
    if (account) {
      window.sessionStorage.setItem(
        DEMO_SESSION_KEY,
        JSON.stringify({
          identifiant: account.identifiant,
          role: account.role,
          nom: account.nom,
          prenom: account.prenom,
          email: account.email,
        }),
      );
    }

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 500));

    toast.success(`${t("Bienvenue", "Welcome")} ${account?.prenom} ${account?.nom}`, {
      description: `${t("Connexion en tant que", "Logged in as")} ${roleLabels[account?.role ?? "etudiant"]}`,
    });

    const destination = resolveDestination(account?.role ?? "etudiant", redirect);
    void navigate({ to: destination, replace: true });
  };

  return (
    <>
      <PageHero
        current={t("Connexion", "Login")}
        eyebrow={t("Espace personnel", "Personal space")}
        title={t("Accédez à votre espace ISSAT", "Access your ISSAT space")}
        lead={t(
          "Étudiants, enseignants et personnel administratif : un seul point d'entrée. Votre espace s'ouvre automatiquement selon votre compte.",
          "Students, teachers and administrative staff: a single entry point. Your space opens automatically based on your account.",
        )}
      />

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Demo accounts */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t("Démonstration", "Demo")}
              title={t("Comptes de test disponibles", "Available test accounts")}
              lead={t(
                "Utilisez l'un de ces identifiants pour explorer les espaces.",
                "Use one of these credentials to explore the spaces.",
              )}
            />

            <ul
              className="mt-8 space-y-4"
              role="list"
              aria-label={t("Comptes de démonstration", "Demo accounts")}
            >
              {DEMO_ACCOUNTS.map((account) => {
                const Icon = roleIcons[account.role];
                return (
                  <li
                    key={account.identifiant}
                    className="reveal border border-border bg-card p-5 rounded-lg hover:border-brand transition-colors cursor-pointer"
                    onClick={() => {
                      setIdentifiant(account.identifiant);
                      setMotDePasse(account.motDePasse);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setIdentifiant(account.identifiant);
                        setMotDePasse(account.motDePasse);
                      }
                    }}
                    aria-label={t(
                      `Remplir le formulaire avec le compte ${account.prenom} ${account.nom} (${roleLabels[account.role]})`,
                      `Fill form with account ${account.prenom} ${account.nom} (${roleLabels[account.role]})`,
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-ink">
                        <Icon aria-hidden="true" className="size-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold truncate">
                            {account.prenom} {account.nom}
                          </span>
                          <span className="shrink-0 inline-flex items-center rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-brand-foreground">
                            {roleLabels[account.role]}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {roleDescriptions[account.role]}
                        </p>
                        <dl className="mt-3 grid gap-1 text-sm font-mono text-xs">
                          <div className="flex gap-2">
                            <dt className="text-muted-foreground">
                              {t("Identifiant:", "Username:")}
                            </dt>
                            <dd className="break-all">{account.identifiant}</dd>
                          </div>
                          <div className="flex gap-2">
                            <dt className="text-muted-foreground">
                              {t("Mot de passe:", "Password:")}
                            </dt>
                            <dd>{account.motDePasse}</dd>
                          </div>
                        </dl>
                        <p className="mt-2 text-xs text-brand font-medium">
                          {t(
                            "Cliquer pour pré-remplir le formulaire →",
                            "Click to pre-fill the form →",
                          )}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <DemoNotice className="mt-8">
              {t(
                "Ces comptes sont fictifs et ne correspondent à aucune personne réelle. Ils servent uniquement à démontrer les fonctionnalités des espaces.",
                "These accounts are fictional and do not correspond to any real person. They are only used to demonstrate the features of the spaces.",
              )}
            </DemoNotice>
          </div>

          {/* Right: Login form */}
          <div className="lg:col-span-7">
            <Card className="border-border mt-60">
              <CardHeader className="pb-4">
                <CardTitle className="font-display text-2xl">
                  {t("Se connecter", "Log in")}
                </CardTitle>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t(
                    "Saisissez vos identifiants pour accéder à votre espace.",
                    "Enter your credentials to access your space.",
                  )}
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {errors.compte && (
                    <div
                      role="alert"
                      className="rounded-lg bg-destructive/10 border border-destructive/30 p-4 text-sm text-destructive"
                    >
                      {errors.compte}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="identifiant" className="font-medium">
                      {t("Identifiant (e-mail)", "Email (username)")}
                    </Label>
                    <div className="relative">
                      <User
                        aria-hidden="true"
                        className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                      />
                      <Input
                        id="identifiant"
                        type="email"
                        autoComplete="email"
                        placeholder="votre.identifiant@issat.example"
                        value={identifiant}
                        onChange={(e) => {
                          setIdentifiant(e.target.value);
                          if (errors.identifiant)
                            setErrors((p) => ({ ...p, identifiant: undefined }));
                        }}
                        className="pl-10"
                        aria-invalid={errors.identifiant ? "true" : "false"}
                        aria-describedby={errors.identifiant ? "identifiant-error" : undefined}
                        disabled={isLoading}
                      />
                    </div>
                    {errors.identifiant && (
                      <p id="identifiant-error" className="text-sm text-destructive" role="alert">
                        {errors.identifiant}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="motDePasse" className="font-medium">
                        {t("Mot de passe", "Password")}
                      </Label>
                    </div>
                    <div className="relative">
                      <Lock
                        aria-hidden="true"
                        className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                      />
                      <Input
                        id="motDePasse"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="••••••••"
                        value={motDePasse}
                        onChange={(e) => {
                          setMotDePasse(e.target.value);
                          if (errors.motDePasse)
                            setErrors((p) => ({ ...p, motDePasse: undefined }));
                        }}
                        className="pl-10 pr-12"
                        aria-invalid={errors.motDePasse ? "true" : "false"}
                        aria-describedby={errors.motDePasse ? "motDePasse-error" : undefined}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        aria-label={
                          showPassword
                            ? t("Masquer le mot de passe", "Hide password")
                            : t("Afficher le mot de passe", "Show password")
                        }
                        aria-pressed={showPassword}
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    </div>
                    {errors.motDePasse && (
                      <p id="motDePasse-error" className="text-sm text-destructive" role="alert">
                        {errors.motDePasse}
                      </p>
                    )}
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <svg
                          className="mr-2 h-4 w-4 animate-spin"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            d="M12 2a10 10 0 0 1 10 10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                            strokeLinecap="round"
                          />
                        </svg>
                        {t("Connexion en cours…", "Logging in…")}
                      </>
                    ) : (
                      <>
                        <LogIn className="mr-2 size-4" aria-hidden="true" />
                        {t("Se connecter", "Log in")}
                      </>
                    )}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground">
                    {t("Pas encore de compte ?", "Don't have an account yet?")}{" "}
                    <Link
                      to="/admissions"
                      className="underline decoration-brand decoration-2 underline-offset-2 hover:text-brand-ink"
                    >
                      {t("Candidater", "Apply")}
                    </Link>{" "}
                    {t("ou", "or")}{" "}
                    <Link
                      to="/contact"
                      className="underline decoration-brand decoration-2 underline-offset-2 hover:text-brand-ink"
                    >
                      {t("nous contacter", "contact us")}
                    </Link>
                  </p>
                </form>
              </CardContent>
            </Card>

            <DemoNotice className="mt-6">
              {t(
                "Connexion de démonstration : il ne s'agit pas d'une authentification sécurisée et aucune donnée réelle n'est stockée. La session se termine à la fermeture de l'onglet.",
                "Demo sign-in: this is not secure authentication and no real data is stored. The session ends when the tab is closed.",
              )}
            </DemoNotice>
          </div>
        </Container>
      </section>

      <CtaBand
        title={t("Besoin d'aide ?", "Need help?")}
        text={t(
          "Contactez le service informatique ou la scolarité pour toute difficulté de connexion.",
          "Contact IT support or the registrar's office for any login difficulties.",
        )}
      >
        <Button asChild variant="inverse" size="xl">
          <Link to="/contact" search={{ objet: "technique" }}>
            {t("Contacter le support", "Contact support")}
          </Link>
        </Button>
      </CtaBand>
    </>
  );
}
