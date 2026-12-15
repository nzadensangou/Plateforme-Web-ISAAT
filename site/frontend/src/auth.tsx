import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { api, json, type Profil } from './api'

type Ctx = {
  utilisateur: Profil | null
  chargement: boolean
  connecter: (email: string, motDePasse: string) => Promise<Profil>
  deconnecter: () => Promise<void>
}
const AuthCtx = createContext<Ctx>(null as unknown as Ctx)
export const useAuth = () => useContext(AuthCtx)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [utilisateur, setUtilisateur] = useState<Profil | null>(null)
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    api<Profil>('/moi')
      .then(setUtilisateur)
      .catch(() => setUtilisateur(null))
      .finally(() => setChargement(false))
  }, [])

  const connecter = async (email: string, motDePasse: string) => {
    const p = await api<Profil>('/auth/connexion', { method: 'POST', body: json({ email, motDePasse }) })
    setUtilisateur(p)
    return p
  }
  const deconnecter = async () => {
    await api<void>('/auth/deconnexion', { method: 'POST' }).catch(() => undefined)
    setUtilisateur(null)
  }
  return <AuthCtx.Provider value={{ utilisateur, chargement, connecter, deconnecter }}>{children}</AuthCtx.Provider>
}
