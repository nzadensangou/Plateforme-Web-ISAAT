'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';

export function ConnexionForm() {
  const t = useTranslations('connexion');
  const [visible, setVisible] = useState(false);
  const [erreurs, setErreurs] = useState<{ id?: string; mdp?: string }>({});
  const [echec, setEchec] = useState(false);

  function soumettre(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const e: typeof erreurs = {};
    if (!String(f.get('identifiant') ?? '').trim()) e.id = t('erreurIdentifiant');
    if (!String(f.get('motdepasse') ?? '')) e.mdp = t('erreurMotDePasse');
    setErreurs(e);
    // Maquette : aucune authentification réelle, toute saisie complète est refusée.
    setEchec(Object.keys(e).length === 0);
  }

  return (
    <form onSubmit={soumettre} noValidate className="space-y-5">
      {echec && (
        <Alert ton="erreur" titre={t('echecTitre')} live="assertive">
          {t('echecTexte')}
        </Alert>
      )}
      <Field id="identifiant" label={t('identifiant')} hint={t('identifiantAide')} required error={erreurs.id}>
        {(p) => <input {...p} name="identifiant" type="text" autoComplete="username" autoCapitalize="none" spellCheck={false} />}
      </Field>
      <Field id="motdepasse" label={t('motDePasse')} required error={erreurs.mdp}>
        {(p) => (
          <div className="flex gap-2">
            <input {...p} name="motdepasse" type={visible ? 'text' : 'password'} autoComplete="current-password" />
            <Button
              variant="secondary"
              aria-pressed={visible}
              onClick={() => setVisible((v) => !v)}
              className="shrink-0"
            >
              {visible ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
              {visible ? t('masquer') : t('afficher')}
            </Button>
          </div>
        )}
      </Field>
      <Button type="submit" className="w-full sm:w-auto">
        <LogIn aria-hidden className="size-5" />
        {t('seConnecter')}
      </Button>
    </form>
  );
}
