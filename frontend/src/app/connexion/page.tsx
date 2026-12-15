"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { authApi } from "@/lib/api";
import { roleHome, saveAuth } from "@/lib/auth";

export default function ConnexionPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [mustChange, setMustChange] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      const res = await authApi.login({ username, password });
      const state = { ...res, username };
      saveAuth(state);
      if (res.mustChangePassword) {
        setMustChange(true);
        setAccessToken(res.accessToken);
      } else {
        router.push(roleHome(res.roles));
      }
    } catch {
      setError(t.auth.error);
    } finally {
      setPending(false);
    }
  }

  async function onChangePassword(e: FormEvent) {
    e.preventDefault();
    if (!accessToken) return;
    setError(null);
    setPending(true);
    try {
      const res = await authApi.changePassword({ currentPassword: password, newPassword }, accessToken);
      const state = { ...res, username };
      saveAuth(state);
      router.push(roleHome(res.roles));
    } catch {
      setError(t.auth.error);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <div className="page-hero">
          <div className="page-hero-inner">
            <p className="eyebrow">ISAAT</p>
            <h1>{t.auth.title}</h1>
            <p className="page-lead">{t.auth.subtitle}</p>
          </div>
        </div>
        <div className="page-shell">
          <div className="page-card" style={{ maxWidth: 620 }}>
            {!mustChange ? (
              <form className="form-stack" onSubmit={onSubmit}>
                <div className="field">
                  <label htmlFor="username">{t.auth.identifier}</label>
                  <input id="username" name="username" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>
                <div className="field">
                  <label htmlFor="password">{t.auth.password}</label>
                  <input id="password" name="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                {error ? <div className="form-error" role="alert">{error}</div> : null}
                <div>
                  <button className="button button-primary" type="submit" disabled={pending}>
                    {pending ? t.auth.submitting : t.auth.submit}
                  </button>
                </div>
              </form>
            ) : (
              <form className="form-stack" onSubmit={onChangePassword}>
                <div className="form-info" role="status">{t.auth.mustChange}</div>
                <div className="field">
                  <label htmlFor="newPassword">{t.auth.newPassword}</label>
                  <input id="newPassword" name="newPassword" type="password" autoComplete="new-password" minLength={12} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                </div>
                <p className="muted" style={{ fontSize: 13 }}>{t.auth.passwordHint}</p>
                {error ? <div className="form-error" role="alert">{error}</div> : null}
                <div>
                  <button className="button button-primary" type="submit" disabled={pending}>
                    {pending ? t.auth.submitting : t.auth.changeSubmit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
