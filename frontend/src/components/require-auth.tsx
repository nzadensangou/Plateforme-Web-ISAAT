"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { hasRole, loadAuth, refreshSession, type AuthState } from "@/lib/auth";
import { useI18n } from "./language-provider";

export function RequireAuth({
  allowed,
  children,
}: {
  allowed: string[];
  children: (auth: AuthState) => React.ReactNode;
}) {
  const router = useRouter();
  const { t } = useI18n();
  const [state, setState] = useState<AuthState | null | "loading">("loading");

  useEffect(() => {
    let mounted = true;
    (async () => {
      const current = loadAuth();
      if (!current) {
        if (mounted) router.replace("/connexion");
        return;
      }
      if (current.mustChangePassword) {
        if (mounted) router.replace("/connexion");
        return;
      }
      // try refresh proactively when close to expiry is omitted for P0; rely on 401 on API later
      const valid = hasRole(current, allowed);
      if (!valid) {
        // attempt refresh once (role unchanged but token freshness) then decide
        const refreshed = await refreshSession();
        const finalState = refreshed ?? current;
        if (!hasRole(finalState, allowed)) {
          if (mounted) setState(null);
          return;
        }
        if (mounted) setState(finalState);
        return;
      }
      if (mounted) setState(current);
    })();
    return () => {
      mounted = false;
    };
  }, [allowed, router]);

  if (state === "loading") return <main className="page-shell"><p className="muted">{t.spaces.loading}</p></main>;
  if (!state) return <main className="page-shell"><p className="form-error" role="alert">{t.spaces.forbidden}</p></main>;
  return <>{children(state)}</>;
}
