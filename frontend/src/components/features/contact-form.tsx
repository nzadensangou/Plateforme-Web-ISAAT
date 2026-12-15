'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { CircleCheck, Send } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';

type Erreurs = Partial<Record<'nom' | 'email' | 'telephone' | 'sujet' | 'message', string>>;
type Etat = 'saisie' | 'envoi' | 'envoye';

const SUJETS = ['concours', 'frais', 'filieres', 'dossier', 'autre'] as const;

export function ContactForm() {
  const t = useTranslations('contact');
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [etat, setEtat] = useState<Etat>('saisie');
  const resume = useRef<HTMLDivElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);

  const nbErreurs = Object.keys(erreurs).length;
  useEffect(() => {
    if (nbErreurs > 0) resume.current?.focus();
  }, [erreurs, nbErreurs]);
  useEffect(() => {
    if (etat === 'envoye') confirmation.current?.focus();
  }, [etat]);

  function valider(f: FormData): Erreurs {
    const e: Erreurs = {};
    const nom = String(f.get('nom') ?? '').trim();
    const email = String(f.get('email') ?? '').trim();
    const tel = String(f.get('telephone') ?? '').trim();
    const message = String(f.get('message') ?? '').trim();
    if (!nom) e.nom = t('erreurs.nomVide');
    if (!email) e.email = t('erreurs.emailVide');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = t('erreurs.emailInvalide');
    if (tel && !/^[+\d][\d\s().-]{6,}$/.test(tel)) e.telephone = t('erreurs.telInvalide');
    if (!f.get('sujet')) e.sujet = t('erreurs.sujetVide');
    if (!message) e.message = t('erreurs.messageVide');
    else if (message.length < 10) e.message = t('erreurs.messageCourt');
    return e;
  }

  function envoyer(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = valider(new FormData(ev.currentTarget));
    setErreurs(e);
    if (Object.keys(e).length > 0) return;
    setEtat('envoi');
    setTimeout(() => setEtat('envoye'), 900); // maquette : aucun envoi réel
  }

  if (etat === 'envoye') {
    return (
      <div ref={confirmation} tabIndex={-1} role="status" className="rounded-lg border border-ok bg-ok-pale p-6 outline-none">
        <p className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#10431f]">
          <CircleCheck aria-hidden className="size-7" />
          {t('succesTitre')}
        </p>
        <p className="mt-2">{t('succesTexte', { ref: 'CT-2026-0142' })}</p>
        <p className="mt-2 text-sm text-[#2c4f37]">{t('maquette')}</p>
        <Button variant="secondary" className="mt-4" onClick={() => setEtat('saisie')}>
          {t('autreMessage')}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} noValidate className="space-y-5" aria-describedby="champs-obligatoires">
      <p id="champs-obligatoires" className="text-sm text-discret">
        {t('champsObligatoires')}
      </p>

      {nbErreurs > 0 && (
        <div ref={resume} tabIndex={-1} role="alert" className="outline-none">
          <Alert ton="erreur" titre={t('erreursTitre', { n: nbErreurs })}>
            <ul className="mt-1 list-disc pl-5">
              {(Object.entries(erreurs) as [string, string][]).map(([champ, msg]) => (
                <li key={champ}>
                  <a href={`#c-${champ}`} className="lien font-semibold !text-[#6e1519]">
                    {msg}
                  </a>
                </li>
              ))}
            </ul>
          </Alert>
        </div>
      )}

      <Field id="c-nom" label={t('nom')} required error={erreurs.nom}>
        {(p) => <input {...p} name="nom" type="text" autoComplete="name" />}
      </Field>
      <Field id="c-email" label={t('email')} hint={t('emailAide')} required error={erreurs.email}>
        {(p) => <input {...p} name="email" type="email" autoComplete="email" inputMode="email" />}
      </Field>
      <Field id="c-telephone" label={t('telephone')} optional error={erreurs.telephone}>
        {(p) => <input {...p} name="telephone" type="tel" autoComplete="tel" inputMode="tel" />}
      </Field>
      <Field id="c-sujet" label={t('sujet')} required error={erreurs.sujet}>
        {(p) => (
          <select {...p} name="sujet" defaultValue="">
            <option value="" disabled>
              {t('sujetPlaceholder')}
            </option>
            {SUJETS.map((s) => (
              <option key={s} value={s}>
                {t(`sujets.${s}`)}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field id="c-message" label={t('message')} hint={t('messageAide')} required error={erreurs.message}>
        {(p) => <textarea {...p} name="message" rows={6} />}
      </Field>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={etat === 'envoi'} aria-live="polite">
          <Send aria-hidden className="size-5" />
          {etat === 'envoi' ? t('envoiEnCours') : t('envoyer')}
        </Button>
        {etat === 'envoi' && <span className="text-discret">{t('patientez')}</span>}
      </div>
    </form>
  );
}
