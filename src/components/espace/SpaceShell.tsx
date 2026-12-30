import { Link, Outlet, useLocation, useNavigate, type LinkProps } from "@tanstack/react-router";
import { LogOut, ShieldAlert, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/site/Logo";
import { Container } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import {
  DEMO_SESSION_KEY,
  canAccess,
  getRedirectPath,
  readDemoSession,
  type DemoRole,
  type DemoSession,
} from "@/lib/demo-auth";
import { useLanguage } from "@/lib/language-context";

export type SpaceNavItem = {
  to: NonNullable<LinkProps["to"]>;
  label: string;
  labelEn: string;
  icon: LucideIcon;
};

const navLinkClass =
  "inline-flex h-12 items-center gap-2 whitespace-nowrap border-b-2 border-transparent px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:border-brand data-[status=active]:font-semibold data-[status=active]:text-foreground";

/**
 * Mise en page commune des trois espaces privés : en-tête, navigation propre à l'espace
 * et contrôle du rôle. Un compte n'ouvre que l'espace de son rôle.
 */
export function SpaceShell({
  role,
  name,
  nameEn,
  nav,
}: {
  role: DemoRole;
  name: string;
  nameEn: string;
  nav: SpaceNavItem[];
}) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const pathname = useLocation({ select: (l) => l.pathname });
  // undefined : lecture en cours ; null : personne n'est connecté.
  const [session, setSession] = useState<DemoSession | null | undefined>(undefined);

  useEffect(() => {
    const current = readDemoSession();
    setSession(current);
    if (!current)
      void navigate({ to: "/connexion", search: { redirect: pathname }, replace: true });
  }, [navigate, pathname]);

  const logout = () => {
    window.sessionStorage.removeItem(DEMO_SESSION_KEY);
    toast.success(t("Vous êtes déconnecté.", "You are signed out."));
    void navigate({ to: "/" });
  };

  if (!session) {
    return (
      <p role="status" className="p-10 text-center text-muted-foreground">
        {t("Chargement de votre espace…", "Loading your space…")}
      </p>
    );
  }

  const allowed = session.role === role && canAccess(session.role, pathname);

  return (
    <div className="min-h-screen bg-secondary">
      <header className="border-b border-border bg-background">
        <Container className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              aria-label={t("ISSAT, retour au site public", "ISSAT, back to public site")}
            >
              <Logo />
            </Link>
            <span className="hidden border-l border-border pl-4 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground md:inline">
              {t(name, nameEn)}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <p className="hidden text-right text-sm sm:block">
              <span className="block font-semibold">
                {session.prenom} {session.nom}
              </span>
              <span className="text-muted-foreground">
                {t("Compte de démonstration", "Demo account")}
              </span>
            </p>
            <Button variant="outline" className="h-11 border-foreground/40" onClick={logout}>
              <LogOut aria-hidden="true" /> {t("Se déconnecter", "Sign out")}
            </Button>
          </div>
        </Container>
        {allowed ? (
          <nav aria-label={t(name, nameEn)} className="border-t border-border">
            <Container>
              <ul className="-mx-3 flex overflow-x-auto">
                {nav.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={navLinkClass}>
                      <item.icon aria-hidden="true" className="size-4" />
                      {t(item.label, item.labelEn)}
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </nav>
        ) : null}
      </header>

      {allowed ? (
        <Outlet />
      ) : (
        <Container className="py-16">
          <div
            role="alert"
            className="mx-auto max-w-lg border border-border bg-card p-8 text-center"
          >
            <ShieldAlert aria-hidden="true" className="mx-auto size-10 text-destructive" />
            <h1 className="mt-4 font-display text-3xl font-medium">
              {t("Accès réservé", "Restricted access")}
            </h1>
            <p className="mt-3 text-muted-foreground">
              {t(
                `Votre compte ne donne pas accès à cette page : elle fait partie de l'${name.toLowerCase()}.`,
                `Your account cannot open this page: it belongs to the ${nameEn.toLowerCase()}.`,
              )}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link to={getRedirectPath(session.role)}>
                  {t("Aller à mon espace", "Go to my space")}
                </Link>
              </Button>
              <Button variant="outline" onClick={logout}>
                {t("Changer de compte", "Switch account")}
              </Button>
            </div>
          </div>
        </Container>
      )}
    </div>
  );
}
