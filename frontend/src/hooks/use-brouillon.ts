'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Garde un brouillon dans le navigateur (utile quand la connexion coupe).
 * L'heure d'enregistrement est affichée pour que l'utilisateur sache que son travail est à l'abri.
 */
export function useBrouillon<T>(cle: string, initial: T) {
  const [valeur, setValeur] = useState<T>(initial);
  const [heure, setHeure] = useState<string | null>(null);
  const charge = useRef(false);

  useEffect(() => {
    try {
      const brut = localStorage.getItem(cle);
      if (brut) {
        const { v, h } = JSON.parse(brut);
        setValeur(v);
        setHeure(h);
      }
    } catch {
      /* stockage indisponible */
    }
    charge.current = true;
  }, [cle]);

  const maj = useCallback(
    (v: T) => {
      setValeur(v);
      const h = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
      setHeure(h);
      try {
        localStorage.setItem(cle, JSON.stringify({ v, h }));
      } catch {
        /* ignoré */
      }
    },
    [cle],
  );

  const effacer = useCallback(() => {
    setValeur(initial);
    setHeure(null);
    try {
      localStorage.removeItem(cle);
    } catch {
      /* ignoré */
    }
  }, [cle, initial]);

  return { valeur, maj, heure, effacer };
}
