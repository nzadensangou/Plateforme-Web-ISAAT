export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public champs?: Record<string, string>,
  ) {
    super(message)
  }
}

/** Appel de l'API : le cookie de session part tout seul (même origine). */
export async function api<T>(chemin: string, init: RequestInit = {}): Promise<T> {
  const enTetes: Record<string, string> = {}
  if (init.body && !(init.body instanceof FormData)) enTetes['Content-Type'] = 'application/json'
  let res: Response
  try {
    res = await fetch('/api' + chemin, { ...init, headers: { ...enTetes, ...(init.headers as Record<string, string>) } })
  } catch {
    throw new ApiError(0, 'RESEAU', 'Impossible de joindre le serveur.')
  }
  if (res.status === 204) return undefined as T
  const donnees = await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, donnees?.code ?? 'ERREUR', donnees?.message ?? 'Une erreur est survenue.', donnees?.champs)
  return donnees as T
}

export const json = (corps: unknown) => JSON.stringify(corps)

// ---- Types ----
export type TypePublication = 'ACTUALITE' | 'COMMUNIQUE' | 'EVENEMENT' | 'OFFRE' | 'INFORMATION'
export const TYPES: TypePublication[] = ['ACTUALITE', 'COMMUNIQUE', 'EVENEMENT', 'OFFRE', 'INFORMATION']
export type Ecole = { nom: string; presentation: string; adresse: string; email: string; telephone: string }
export type FormationResume = { id: number; nom: string; niveau: string; duree: string; langue: string }
export type Departement = { id: number; nom: string; description: string; formations: FormationResume[] }
export type Formation = FormationResume & { programme: string; conditionsAdmission: string; fraisScolarite: string; departement: string }
export type PublicationResume = { id: number; titre: string; type: TypePublication; etat: string; datePublication: string | null; extrait: string }
export type Publication = { id: number; titre: string; contenu: string; type: TypePublication; etat: 'BROUILLON' | 'PUBLIE'; datePublication: string | null }
export type Page<T> = { elements: T[]; page: number; totalPages: number; total: number }
export type Faq = { id: number; question: string; reponse: string; theme: string | null }
export type Profil = { id: number; nom: string; prenom: string; email: string; role: 'ETUDIANT' | 'ADMIN'; langue: string; matricule: string | null; formation: string | null }
export type Note = { matiere: string; type: string; valeur: number }
export type FormationGestion = Formation & { departementId: number }
export type EtudiantGestion = {
  id: number
  nom: string
  prenom: string
  email: string
  matricule: string
  formationId: number | null
  formation: string | null
  actif: boolean
}
