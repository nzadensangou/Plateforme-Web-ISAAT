import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '../auth'
import { Chargement } from './Etat'

/** Réserve une page à un rôle. Le contrôle réel est fait par l'API : ceci ne fait que guider l'utilisateur. */
export default function Protege({ role, children }: { role: 'ETUDIANT' | 'ADMIN'; children: ReactNode }) {
  const { utilisateur, chargement } = useAuth()
  const lieu = useLocation()
  if (chargement) return <Chargement />
  if (!utilisateur) return <Navigate to="/connexion" state={{ de: lieu.pathname }} replace />
  if (utilisateur.role !== role) return <Navigate to="/" replace />
  return <>{children}</>
}
