"use client";

import { useEffect, useState } from "react";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";
import { authApi, studentApi, type StudentMe } from "@/lib/api";
import { saveAuth, type AuthState } from "@/lib/auth";

export default ProfilPage;

function ProfilPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ETUDIANT"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.student} auth={auth}>
          <Profil auth={auth} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

function Profil({ auth }: { auth: AuthState }) {
  const [me, setMe] = useState<StudentMe | null>(null);
  const [email, setEmail] = useState("");
  const [urgent, setUrgent] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    studentApi.me(auth.accessToken)
      .then((data) => {
        if (!active) return;
        setMe(data);
        setEmail(data.email || "");
        setUrgent(data.annoncesUrgentesParEmail);
      })
      .catch(() => { if (active) setError("Impossible de charger le profil."); });
    return () => { active = false; };
  }, [auth.accessToken]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const token = new URLSearchParams(window.location.search).get("confirmEmailToken");
    if (!token) return;
    let active = true;
    studentApi.confirmEmailToken(token)
      .then(async () => {
        if (!active) return;
        setMessage("Adresse email confirmée.");
        const refreshed = await studentApi.me(auth.accessToken);
        if (active) setMe(refreshed);
        window.history.replaceState({}, "", window.location.pathname);
      })
      .catch(() => { if (active) setError("Lien de confirmation invalide ou expiré."); });
    return () => { active = false; };
  }, [auth.accessToken]);

  async function run(action: () => Promise<void>, success: string) {
    setError("");
    setMessage("");
    try {
      await action();
      setMessage(success);
    } catch {
      setError("La mise à jour a échoué.");
    }
  }

  return (
    <div style={{ display: "grid", gap: 20, maxWidth: 820 }}>
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Espace étudiant</p>
          <h1>Profil &amp; sécurité</h1>
          <p className="muted">{me ? `${me.matricule} · ${me.filiere} · ${me.niveau}` : "Gestion de l'adresse email et du mot de passe."}</p>
        </div>
      </div>

      {message && <div className="form-info">{message}</div>}
      {error && <div className="form-error">{error}</div>}

      <section className="dash-card" style={{ display: "grid", gap: 12 }}>
        <h2 style={{ margin: 0 }}>Coordonnées</h2>
        <label style={{ display: "grid", gap: 6 }}>
          <span className="muted">Email (facultatif)</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nom@exemple.cm" />
        </label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="button" className="btn-primary" onClick={() => run(async () => {
            await studentApi.requestEmailConfirmation(auth.accessToken, email);
          }, "Un lien de confirmation a été envoyé à cette adresse.")}>Envoyer le lien de confirmation</button>
          {me?.emailConfirme && <span className="muted">Adresse confirmée : {me.email}</span>}
          {me?.email && !me.emailConfirme && <span className="muted">En attente de confirmation : {me.email}</span>}
        </div>
      </section>

      <section className="dash-card" style={{ display: "grid", gap: 12 }}>
        <h2 style={{ margin: 0 }}>Notifications</h2>
        <label style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input type="checkbox" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} />
          <span>Recevoir les annonces urgentes par email</span>
        </label>
        <div>
          <button type="button" className="btn-primary" onClick={() => run(async () => {
            await studentApi.updateNotifications(auth.accessToken, urgent);
            setMe(await studentApi.me(auth.accessToken));
          }, "Préférences enregistrées.")}>Enregistrer</button>
        </div>
      </section>

      <section className="dash-card" style={{ display: "grid", gap: 12 }}>
        <h2 style={{ margin: 0 }}>Mot de passe</h2>
        <label style={{ display: "grid", gap: 6 }}>
          <span className="muted">Mot de passe actuel</span>
          <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span className="muted">Nouveau mot de passe</span>
          <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        </label>
        <div>
          <button type="button" className="btn-primary" onClick={() => run(async () => {
            const tokens = await authApi.changePassword({ currentPassword, newPassword }, auth.accessToken);
            saveAuth({ ...tokens, username: auth.username });
            setCurrentPassword("");
            setNewPassword("");
          }, "Mot de passe modifié.")}>Changer le mot de passe</button>
        </div>
      </section>
    </div>
  );
}
