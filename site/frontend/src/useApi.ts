import { useCallback, useEffect, useState } from 'react'
import { api, ApiError } from './api'

/** Charge une ressource et expose les états « chargement », « échec » et « réessayer ». */
export function useApi<T>(chemin: string | null) {
  const [donnees, setDonnees] = useState<T | null>(null)
  const [erreur, setErreur] = useState<ApiError | null>(null)
  const [chargement, setChargement] = useState(chemin !== null)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (chemin === null) return
    let annule = false
    setChargement(true)
    setErreur(null)
    api<T>(chemin)
      .then((d) => !annule && setDonnees(d))
      .catch((e) => !annule && setErreur(e as ApiError))
      .finally(() => !annule && setChargement(false))
    return () => {
      annule = true
    }
  }, [chemin, n])

  const recharger = useCallback(() => setN((x) => x + 1), [])
  return { donnees, erreur, chargement, recharger }
}
