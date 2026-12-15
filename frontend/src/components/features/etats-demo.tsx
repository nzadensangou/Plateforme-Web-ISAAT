'use client';

import { useEffect, useRef, useState } from 'react';
import { Inbox, RefreshCw, WifiOff } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Statut } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Skeleton } from '@/components/ui/skeleton';

type Etat = 'repos' | 'chargement' | 'erreur' | 'vide' | 'ok';

function Zone({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 rounded-lg border border-ligne bg-surface p-4 md:p-5">
      <h2 className="text-xl">{titre}</h2>
      {children}
    </section>
  );
}

export function EtatsDemo() {
  const [etat, setEtat] = useState<Etat>('repos');
  const [tentatives, setTentatives] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function lancer(scenario: 'ok' | 'erreur' | 'vide') {
    setEtat('chargement');
    timer.current = setTimeout(() => {
      if (scenario === 'erreur' && tentatives === 0) { setEtat('erreur'); setTentatives(1); }
      else setEtat(scenario === 'vide' ? 'vide' : 'ok');
    }, 1400);
  }

  return (
    <div className="space-y-8">
      <Zone titre="Boutons">
        <div className="flex flex-wrap gap-3">
          <Button>Principal</Button>
          <Button variant="secondary">Secondaire</Button>
          <Button variant="quiet">Discret</Button>
          <Button variant="danger">Supprimer</Button>
          <Button disabled>Désactivé</Button>
        </div>
        <p className="text-sm text-discret">Un seul bouton principal par écran. Un bouton désactivé est toujours accompagné d’une phrase qui explique pourquoi.</p>
      </Zone>

      <Zone titre="Champs">
        <div className="grid gap-5 md:grid-cols-3">
          <Field id="x1" label="Normal" hint="Une aide avant la saisie.">{(p) => <input {...p} type="text" />}</Field>
          <Field id="x2" label="Avec erreur" error="Cette adresse e-mail semble incomplète.">{(p) => <input {...p} type="email" defaultValue="aicha@" />}</Field>
          <Field id="x3" label="Désactivé">{(p) => <input {...p} type="text" disabled defaultValue="Non modifiable" />}</Field>
        </div>
      </Zone>

      <Zone titre="Statuts : toujours un texte et une icône">
        <div className="flex flex-wrap gap-2">
          <Statut ton="ok">Validée</Statut><Statut ton="attente">En attente de validation</Statut><Statut ton="cours">En cours</Statut>
          <Statut ton="refus">Rejetée</Statut><Statut ton="verrou">Verrouillée</Statut><Statut ton="neutre">Brouillon</Statut><Statut ton="archive">Archivée</Statut>
        </div>
      </Zone>

      <Zone titre="Messages">
        <div className="space-y-3">
          <Alert ton="info" titre="Information">Un fait utile, sans urgence.</Alert>
          <Alert ton="succes" titre="Succès">L’action a réussi et ce qui a changé est dit clairement.</Alert>
          <Alert ton="attention" titre="Attention">Quelque chose mérite d’être vérifié avant de continuer.</Alert>
          <Alert ton="erreur" titre="Erreur">Ce qui s’est passé et ce qu’il faut faire maintenant.</Alert>
        </div>
      </Zone>

      <Zone titre="Chargement, liste vide, erreur">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => lancer('ok')}>Charger une liste</Button>
          <Button variant="secondary" onClick={() => { setTentatives(0); lancer('erreur'); }}>Simuler une erreur</Button>
          <Button variant="secondary" onClick={() => lancer('vide')}>Simuler une liste vide</Button>
          <Button variant="quiet" onClick={() => { setEtat('repos'); setTentatives(0); }}>Réinitialiser</Button>
        </div>

        <div aria-live="polite" className="min-h-40 rounded-md border border-dashed border-ligne-forte p-4">
          {etat === 'repos' && <p className="text-discret">Choisissez un scénario ci-dessus.</p>}
          {etat === 'chargement' && (
            <div role="status" aria-busy="true">
              <span className="sr-only">Chargement en cours…</span>
              <Skeleton className="h-6 w-2/3" /><Skeleton className="mt-3 h-6 w-1/2" /><Skeleton className="mt-3 h-6 w-3/5" />
            </div>
          )}
          {etat === 'ok' && (
            <ul className="divide-y divide-ligne">
              {['Génie logiciel — 14,5', 'Bases de données avancées — 12', 'Réseaux — 11'].map((x) => <li key={x} className="py-2">{x}</li>)}
            </ul>
          )}
          {etat === 'vide' && (
            <div>
              <p className="flex items-center gap-2 font-serif text-xl font-semibold"><Inbox aria-hidden className="size-6 text-discret" /> Aucune note pour l’instant</p>
              <p className="mt-1 text-discret">Elles apparaîtront ici dès que l’administration les aura validées.</p>
            </div>
          )}
          {etat === 'erreur' && (
            <Alert ton="erreur" titre="Impossible de charger la liste">
              Le serveur ne répond pas. Vos données ne sont pas perdues.
              <div className="mt-3"><Button onClick={() => lancer('ok')}><RefreshCw aria-hidden className="size-5" /> Réessayer</Button></div>
            </Alert>
          )}
        </div>
      </Zone>

      <Zone titre="Hors connexion">
        <div role="status" className="flex items-start gap-3 rounded-md border border-[#a8780f] bg-ocre-pale px-4 py-2.5 text-ocre-texte">
          <WifiOff aria-hidden className="mt-0.5 size-5 shrink-0" />
          <p><strong>Vous êtes hors connexion.</strong> Ce que vous avez déjà saisi est conservé sur cet appareil. Reprenez quand le réseau revient.</p>
        </div>
        <p className="text-sm text-discret">Cette bannière apparaît automatiquement, en haut de chaque espace connecté, quand l’appareil perd le réseau. Essayez en coupant le Wi-Fi.</p>
      </Zone>
    </div>
  );
}
