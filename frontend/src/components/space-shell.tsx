"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "./language-provider";
import { authApi } from "@/lib/api";
import { saveAuth, type AuthState } from "@/lib/auth";

export function SpaceShell({
  title,
  auth,
  children,
}: {
  title: string;
  auth: AuthState;
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  const router = useRouter();

  async function logout() {
    try {
      await authApi.logout(auth.accessToken);
    } catch {
      // local logout anyway
    }
    saveAuth(null);
    router.push("/connexion");
  }

  return (
    <>
      <header className="site-header site-header-simple">
        <Link className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">I</span>
          <span><strong>{t.brand}</strong><small>{title}</small></span>
        </Link>
        <div className="header-actions">
          <span className="muted" style={{ fontSize: 13 }}>{auth.username}</span>
          <button className="button button-outline" type="button" onClick={logout}>{t.nav.logout}</button>
        </div>
      </header>
      <main id="contenu" className="dashboard">
        {children}
      </main>
    </>
  );
}
