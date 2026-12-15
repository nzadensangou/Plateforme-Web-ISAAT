'use client';

import { useSyncExternalStore } from 'react';
import { WifiOff } from 'lucide-react';

function abonner(cb: () => void) {
  window.addEventListener('online', cb);
  window.addEventListener('offline', cb);
  return () => {
    window.removeEventListener('online', cb);
    window.removeEventListener('offline', cb);
  };
}

/** Signale la coupure de connexion et rassure : les saisies restent sur l'appareil. */
export function OfflineBanner() {
  const enLigne = useSyncExternalStore(abonner, () => navigator.onLine, () => true);
  if (enLigne) return null;
  return (
    <div role="status" className="flex items-start gap-3 border-b border-[#a8780f] bg-ocre-pale px-4 py-2.5 text-ocre-texte md:px-6">
      <WifiOff aria-hidden className="mt-0.5 size-5 shrink-0" />
      <p>
        <strong>Vous êtes hors connexion.</strong> Ce que vous avez déjà saisi est conservé sur cet appareil. Reprenez
        quand le réseau revient.
      </p>
    </div>
  );
}
