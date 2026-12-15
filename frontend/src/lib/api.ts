export type ApiError = {
  status: number;
  code?: string;
  message: string;
  details?: Record<string, string>;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api/v1";

export async function apiFetch<T>(path: string, init: RequestInit = {}, accessToken?: string | null): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && init.body && !(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  const data = text ? safeJson(text) : null;
  if (!res.ok) {
    const err: ApiError = {
      status: res.status,
      code: data?.code,
      message: data?.message || res.statusText || "Request failed",
      details: data?.details,
    };
    throw err;
  }
  return data as T;
}

export async function apiFetchBlob(path: string, init: RequestInit = {}, accessToken?: string | null): Promise<Blob> {
  const headers = new Headers(init.headers);
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  if (!res.ok) {
    const text = await res.text();
    const data = text ? safeJson(text) : null;
    const err: ApiError = {
      status: res.status,
      code: data?.code,
      message: data?.message || res.statusText || "Request failed",
      details: data?.details,
    };
    throw err;
  }
  return res.blob();
}

function safeJson(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export type TokenResponse = {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  refreshTokenExpiresAt: string;
  roles: string[];
  mustChangePassword: boolean;
};

export type LoginRequest = { username: string; password: string };
export type RefreshRequest = { refreshToken: string };
export type PasswordChangeRequest = { currentPassword?: string | null; newPassword: string };

export const authApi = {
  login: (body: LoginRequest) => apiFetch<TokenResponse>("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  refresh: (body: RefreshRequest) => apiFetch<TokenResponse>("/auth/refresh", { method: "POST", body: JSON.stringify(body) }),
  changePassword: (body: PasswordChangeRequest, token: string) =>
    apiFetch<TokenResponse>("/auth/change-password", { method: "POST", body: JSON.stringify(body) }, token),
  logout: (token: string) => apiFetch<void>("/auth/logout", { method: "POST" }, token),
};

export type Filiere = { id: string; code: string; nom: string; niveau: string; departement: string; description?: string | null; objectifs?: string | null; debouches?: string | null; duree?: string | null };

export type Annonce = { id: string; titreFr: string; titreEn?: string; contenuFr: string; contenuEn?: string; urgent: boolean; publieLe?: string };
export type Faq = { id: string; questionFr: string; questionEn?: string; reponseFr: string; reponseEn?: string; categorie?: string };
export type Concours = { id: string; annee: number; filiereNom?: string; titreFr: string; titreEn?: string; descriptionFr?: string; descriptionEn?: string; dateLimite?: string; dateConcours?: string; centres?: string; fraisInscription?: number; dossierRequis?: string };
export type ResultatConcours = { id: string; nom: string; prenom: string; filiereNom?: string; statut: 'ADMIS' | 'LISTE_ATTENTE' };
export type ContactRequest = { nom: string; email: string; sujet: string; message: string };
export type Opportunite = { id: string; type: 'STAGE' | 'EMPLOI'; titreFr: string; titreEn?: string; descriptionFr?: string; descriptionEn?: string; entreprise: string; lieu?: string; dateDebut?: string; dateFin?: string; dateLimite?: string };
export type SearchResult = { categorie: string; titre: string; description?: string; href: string };
export type PagePublic = { slug: string; titreFr: string; titreEn?: string; contenuFr: string; contenuEn?: string; publieLe?: string };
export type DocumentPublic = { id: string; titreFr: string; titreEn?: string; categorie?: string; nomFichier: string; contentType: string; taille: number };

export const publicApi = {
  filieres: (params?: {niveau?: string; departement?: string}) => {
    const q = new URLSearchParams();
    if (params?.niveau) q.set('niveau', params.niveau);
    if (params?.departement) q.set('departement', params.departement);
    const s = q.toString();
    return apiFetch<Filiere[]>(`/public/filieres${s ? `?${s}` : ''}`);
  },
  filiere: (id: string) => apiFetch<Filiere>(`/public/filieres/${encodeURIComponent(id)}`),
  annonces: () => apiFetch<Annonce[]>('/public/annonces'),
  faq: () => apiFetch<Faq[]>('/public/faq'),
  concours: () => apiFetch<Concours[]>('/public/concours'),
  resultats: (concoursId: string, q?: string) => apiFetch<ResultatConcours[]>(`/public/concours/${concoursId}/resultats${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  contact: (body: ContactRequest) => apiFetch<void>('/public/contact', { method: 'POST', body: JSON.stringify(body) }),
  opportunites: (type?: 'STAGE' | 'EMPLOI') => apiFetch<Opportunite[]>(`/public/opportunites${type ? `?type=${type}` : ''}`),
  search: (q: string) => apiFetch<SearchResult[]>(`/public/search?q=${encodeURIComponent(q)}`),
  page: (slug: string) => apiFetch<PagePublic>(`/public/pages/${encodeURIComponent(slug)}`),
  documents: () => apiFetch<DocumentPublic[]>('/public/documents'),
};

export type Departement = { id: string; code: string; nom: string; description?: string | null };
export type FiliereAdmin = { id: string; code: string; nom: string; niveau: string; departementId: string; departementNom: string; description?: string | null; objectifs?: string | null; debouches?: string | null; duree?: string | null };
export type Student = { id: string; matricule: string; nom: string; prenom: string; filiereId: string; filiereNom: string; niveau: string; email?: string | null; actif: boolean; mustChangePassword: boolean };

export type Matiere = { id: string; code: string; nom: string; coefficient: number; semestre?: string; filiereId: string; filiereNom: string; archivee: boolean };
export type Salle = { id: string; code: string; nom: string; capacite?: number; batiment?: string };
export type Affectation = { id: string; enseignantUserId: string; enseignantNom: string; matiereId: string; matiereNom: string; filiereId: string; filiereNom: string; niveau: string; anneeAcademique: string };
export type PersonnelAccount = { id: string; username: string; role: string; nom: string; prenom: string; email?: string | null; departementId?: string | null; mustChangePassword: boolean; enabled: boolean };

export const systemApi = {
  personnel: (token: string) => apiFetch<PersonnelAccount[]>('/system/personnel', {}, token),
  createPersonnel: (token: string, body: Record<string, unknown>) =>
    apiFetch<PersonnelAccount>('/system/personnel', { method: 'POST', body: JSON.stringify(body) }, token),
};

export const adminApi = {
  departements: (token: string) => apiFetch<Departement[]>("/admin/departements", {}, token),
  createDepartement: (token: string, body: Partial<Departement>) => apiFetch<Departement>("/admin/departements", { method: "POST", body: JSON.stringify(body) }, token),
  filieres: (token: string) => apiFetch<FiliereAdmin[]>("/admin/filieres", {}, token),
  createFiliere: (token: string, body: Record<string, unknown>) => apiFetch<FiliereAdmin>("/admin/filieres", { method: "POST", body: JSON.stringify(body) }, token),
  matieres: (token: string) => apiFetch<Matiere[]>("/admin/matieres", {}, token),
  createMatiere: (token: string, body: Record<string, unknown>) => apiFetch<Matiere>("/admin/matieres", { method: "POST", body: JSON.stringify(body) }, token),
  salles: (token: string) => apiFetch<Salle[]>("/admin/salles", {}, token),
  createSalle: (token: string, body: Record<string, unknown>) => apiFetch<Salle>("/admin/salles", { method: "POST", body: JSON.stringify(body) }, token),
  affectations: (token: string) => apiFetch<Affectation[]>("/admin/affectations", {}, token),
  createAffectation: (token: string, body: Record<string, unknown>) => apiFetch<Affectation>("/admin/affectations", { method: "POST", body: JSON.stringify(body) }, token),
  personnel: (token: string) => apiFetch<PersonnelAccount[]>("/admin/personnel", {}, token),
  students: (token: string) => apiFetch<Student[]>("/admin/etudiants", {}, token),
  createStudent: (token: string, body: Record<string, unknown>) => apiFetch<Student>("/admin/etudiants", { method: "POST", body: JSON.stringify(body) }, token),
  previewStudentsImport: (token: string, file: File) => {
    const fd = new FormData(); fd.append('file', file);
    return apiFetch<CsvPreview>('/admin/etudiants/import/preview', { method: 'POST', body: fd }, token);
  },
  importStudents: (token: string, file: File, defaultPassword: string) => {
    const fd = new FormData(); fd.append('file', file);
    return apiFetch<{ imported: number; errors: string[] }>(
      `/admin/etudiants/import?defaultPassword=${encodeURIComponent(defaultPassword)}`,
      { method: 'POST', body: fd },
      token,
    );
  },
};

export type CsvPreview = { headers: string[]; rowCount: number; sampleRows: Record<string, string>[]; errors: string[] };

export type AdminAnnonce = { id: string; titreFr: string; titreEn?: string; contenuFr: string; contenuEn?: string; audience: string; urgent: boolean; statut: string; publieLe?: string; auteurUsername?: string; majLe?: string };
export type AdminFaq = { id: string; questionFr: string; questionEn?: string; reponseFr: string; reponseEn?: string; categorie?: string; ordreAffichage: number; publie: boolean; majLe?: string };
export type AdminRevision = { id: string; titreFr: string; titreEn?: string; statut: string; note?: string; creeLe: string; creePar?: string };
export type AdminConcours = { id: string; annee: number; filiereId?: string; filiereNom?: string; titreFr: string; titreEn?: string; descriptionFr?: string; descriptionEn?: string; dateLimite?: string; dateConcours?: string; centres?: string; fraisInscription?: number; dossierRequis?: string; statut: string; publieLe?: string };
export type AdminResultat = { id: string; nom: string; prenom: string; filiereNom?: string; statut: string; publieLe?: string };
export type AdminContact = { id: string; nom: string; email: string; sujet: string; message: string; statut: string; noteInterne?: string; createdAt: string };

export type AuditEntry = { id: string; occurredAt: string; actorUsername?: string; actorRole?: string; action: string; targetType?: string; targetId?: string; outcome: string; details?: string; ipAddress?: string };
export type Page<T> = { content: T[]; totalElements: number; totalPages: number; number: number; size: number };
export type PageAdmin = { id: string; slug: string; titreFr: string; titreEn?: string; contenuFr: string; contenuEn?: string; statut: string; publieLe?: string; majLe?: string; majPar?: string };
export type PageRevision = { id: string; titreFr: string; titreEn?: string; statut: string; note?: string; creeLe: string; creePar?: string };
export type DocumentAdmin = { id: string; titreFr: string; titreEn?: string; categorie?: string; nomFichier: string; contentType: string; taille: number; statut: string; publieLe?: string };

export const auditApi = {
  notes: (token: string, page = 0) => apiFetch<Page<AuditEntry>>(`/admin/audit/notes?page=${page}&size=20`, {}, token),
  comptes: (token: string, page = 0) => apiFetch<Page<AuditEntry>>(`/system/audit/comptes?page=${page}&size=20`, {}, token),
  connexions: (token: string, page = 0) => apiFetch<Page<AuditEntry>>(`/system/audit/connexions?page=${page}&size=20`, {}, token),
};

export const contentAdminApi = {
  pages: (token: string) => apiFetch<PageAdmin[]>('/admin/pages', {}, token),
  savePage: (token: string, body: { slug: string; titreFr: string; titreEn?: string; contenuFr: string; contenuEn?: string }, id?: string) =>
    apiFetch<PageAdmin>(id ? `/admin/pages/${id}` : '/admin/pages', { method: id ? 'PUT' : 'POST', body: JSON.stringify(body) }, token),
  publishPage: (token: string, id: string) => apiFetch<PageAdmin>(`/admin/pages/${id}/publier`, { method: 'POST' }, token),
  draftPage: (token: string, id: string) => apiFetch<PageAdmin>(`/admin/pages/${id}/brouillon`, { method: 'POST' }, token),
  revisions: (token: string, id: string) => apiFetch<PageRevision[]>(`/admin/pages/${id}/revisions`, {}, token),
  restoreRevision: (token: string, id: string, revisionId: string) => apiFetch<PageAdmin>(`/admin/pages/${id}/revisions/${revisionId}/restaurer`, { method: 'POST' }, token),
  documents: (token: string) => apiFetch<DocumentAdmin[]>('/admin/documents', {}, token),
  uploadDocument: (token: string, form: FormData) => apiFetch<DocumentAdmin>('/admin/documents', { method: 'POST', body: form }, token),
  publishDocument: (token: string, id: string) => apiFetch<DocumentAdmin>(`/admin/documents/${id}/publier`, { method: 'POST' }, token),
  draftDocument: (token: string, id: string) => apiFetch<DocumentAdmin>(`/admin/documents/${id}/brouillon`, { method: 'POST' }, token),
  deleteDocument: (token: string, id: string) => apiFetch<void>(`/admin/documents/${id}`, { method: 'DELETE' }, token),
};

export const adminPublicApi = {
  contacts: (token: string) => apiFetch<AdminContact[]>('/admin/contacts', {}, token),
  updateContact: (token: string, id: string, body: { statut: string; noteInterne?: string }) =>
    apiFetch<AdminContact>(`/admin/contacts/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(body) }, token),
  annonces: (token: string) => apiFetch<AdminAnnonce[]>('/admin/annonces', {}, token),
  createAnnonce: (token: string, body: Record<string, unknown>) =>
    apiFetch<AdminAnnonce>('/admin/annonces', { method: 'POST', body: JSON.stringify(body) }, token),
  updateAnnonce: (token: string, id: string, body: Record<string, unknown>) =>
    apiFetch<AdminAnnonce>(`/admin/annonces/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(body) }, token),
  publishAnnonce: (token: string, id: string) =>
    apiFetch<AdminAnnonce>(`/admin/annonces/${encodeURIComponent(id)}/publier`, { method: 'POST' }, token),
  draftAnnonce: (token: string, id: string) =>
    apiFetch<AdminAnnonce>(`/admin/annonces/${encodeURIComponent(id)}/brouillon`, { method: 'POST' }, token),
  annonceRevisions: (token: string, id: string) => apiFetch<AdminRevision[]>(`/admin/annonces/${encodeURIComponent(id)}/revisions`, {}, token),
  restoreAnnonceRevision: (token: string, id: string, revisionId: string) =>
    apiFetch<AdminAnnonce>(`/admin/annonces/${encodeURIComponent(id)}/revisions/${encodeURIComponent(revisionId)}/restaurer`, { method: 'POST' }, token),
  faq: (token: string) => apiFetch<AdminFaq[]>('/admin/faq', {}, token),
  createFaq: (token: string, body: Record<string, unknown>) => apiFetch<AdminFaq>('/admin/faq', { method: 'POST', body: JSON.stringify(body) }, token),
  updateFaq: (token: string, id: string, body: Record<string, unknown>) => apiFetch<AdminFaq>(`/admin/faq/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(body) }, token),
  publishFaq: (token: string, id: string) => apiFetch<AdminFaq>(`/admin/faq/${encodeURIComponent(id)}/publier`, { method: 'POST' }, token),
  draftFaq: (token: string, id: string) => apiFetch<AdminFaq>(`/admin/faq/${encodeURIComponent(id)}/brouillon`, { method: 'POST' }, token),
  faqRevisions: (token: string, id: string) => apiFetch<AdminRevision[]>(`/admin/faq/${encodeURIComponent(id)}/revisions`, {}, token),
  restoreFaqRevision: (token: string, id: string, revisionId: string) =>
    apiFetch<AdminFaq>(`/admin/faq/${encodeURIComponent(id)}/revisions/${encodeURIComponent(revisionId)}/restaurer`, { method: 'POST' }, token),
  concours: (token: string) => apiFetch<AdminConcours[]>('/admin/concours', {}, token),
  createConcours: (token: string, body: Record<string, unknown>) =>
    apiFetch<AdminConcours>('/admin/concours', { method: 'POST', body: JSON.stringify(body) }, token),
  publishConcours: (token: string, id: string) =>
    apiFetch<AdminConcours>(`/admin/concours/${encodeURIComponent(id)}/publier`, { method: 'POST' }, token),
  resultats: (token: string, concoursId: string) =>
    apiFetch<AdminResultat[]>(`/admin/concours/${encodeURIComponent(concoursId)}/resultats`, {}, token),
  addResultat: (token: string, concoursId: string, body: Record<string, unknown>) =>
    apiFetch<AdminResultat>(`/admin/concours/${encodeURIComponent(concoursId)}/resultats`, { method: 'POST', body: JSON.stringify(body) }, token),
};

export type StudentMe = { id: string; matricule: string; nom: string; prenom: string; filiere: string; niveau: string; email?: string; emailConfirme: boolean; annoncesUrgentesParEmail: boolean; prochainCours?: string };
export type SeanceDto = { id: string; date: string; debut: string; fin: string; matiere: string; filiere: string; niveau: string; salle?: string; type: string; statut: string; enseignant?: string; consigne?: string };
export type ChangementDto = { id: string; date: string; type: string; ancienneValeur?: string; nouvelleValeur?: string; matiere: string; dateSeance: string };
export type NoteDto = { id: string; matiereId: string; matiere: string; evaluation: string; valeur: number; poids: number; dateValidation?: string };
export type AbsenceDto = { id: string; date: string; debut: string; matiere: string; retard: boolean; statut: string; dateSaisie: string };
export type ReleveDto = { id: string; matricule: string; nom: string; prenom: string; filiere: string; niveau: string; anneeAcademique: string; moyenne?: number; rang?: number; effectifClasse?: number; statut: string; datePublication?: string; notes: NoteDto[] };
export type EvaluationDto = { id: string; intitule: string; poids: number; figee: boolean };
export type EnseignantNoteDto = { id: string; etudiantId: string; matricule: string; nom: string; prenom: string; evaluationId: string; evaluation: string; valeur: number; statut: string; matiereId: string; matiere: string };
export type EnseignantMatiereDto = { id: string; code: string; nom: string; filiere: string; niveau: string };
export type EtudiantCoursDto = { id: string; matricule: string; nom: string; prenom: string };

export const studentApi = {
  me: (token: string) => apiFetch<StudentMe>('/student/me', {}, token),
  planning: (token: string, from?: string, to?: string) => {
    const q = new URLSearchParams();
    if (from) q.set('from', from);
    if (to) q.set('to', to);
    const s = q.toString();
    return apiFetch<SeanceDto[]>(`/student/planning${s ? `?${s}` : ''}`, {}, token);
  },
  changements: (token: string) => apiFetch<ChangementDto[]>('/student/changements', {}, token),
  notes: (token: string) => apiFetch<NoteDto[]>('/student/notes', {}, token),
  releve: (token: string, annee?: string) => apiFetch<ReleveDto>(`/student/releve${annee ? `?annee=${encodeURIComponent(annee)}` : ''}`, {}, token),
  absences: (token: string) => apiFetch<AbsenceDto[]>('/student/absences', {}, token),
  requestEmailConfirmation: (token: string, email: string) =>
    apiFetch<void>('/student/email/confirmation', { method: 'POST', body: JSON.stringify({ email }) }, token),
  confirmEmailToken: (tokenValue: string) =>
    apiFetch<void>('/public/email/confirm', { method: 'POST', body: JSON.stringify({ token: tokenValue }) }),
  downloadRelevePdf: async (token: string, annee?: string) => {
    const blob = await apiFetchBlob(`/student/releve.pdf${annee ? `?annee=${encodeURIComponent(annee)}` : ''}`, {}, token);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `releve-${annee || 'annee'}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  },
  updateNotifications: (token: string, annoncesUrgentesParEmail: boolean) => apiFetch<void>('/student/notifications', { method: 'PUT', body: JSON.stringify({ annoncesUrgentesParEmail }) }, token),
};

export const teacherApi = {
  matieres: (token: string) => apiFetch<EnseignantMatiereDto[]>('/teacher/matieres', {}, token),
  etudiants: (token: string, matiereId: string) => apiFetch<EtudiantCoursDto[]>(`/teacher/matieres/${encodeURIComponent(matiereId)}/etudiants`, {}, token),
  evaluations: (token: string, matiereId: string) => apiFetch<EvaluationDto[]>(`/teacher/matieres/${encodeURIComponent(matiereId)}/evaluations`, {}, token),
  createEvaluation: (token: string, matiereId: string, body: { intitule: string; poids: number }) => apiFetch<EvaluationDto>(`/teacher/matieres/${encodeURIComponent(matiereId)}/evaluations`, { method: 'POST', body: JSON.stringify(body) }, token),
  updateEvaluation: (token: string, id: string, body: { intitule: string; poids: number }) => apiFetch<EvaluationDto>(`/teacher/evaluations/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(body) }, token),
  notes: (token: string, evaluationId: string) => apiFetch<EnseignantNoteDto[]>(`/teacher/notes?evaluationId=${encodeURIComponent(evaluationId)}`, {}, token),
  saveNote: (token: string, body: { etudiantId: string; evaluationId: string; valeur: number }) => apiFetch<EnseignantNoteDto>('/teacher/notes', { method: 'POST', body: JSON.stringify(body) }, token),
  submitNotes: (token: string, matiereId: string) => apiFetch<{ submitted: number }>('/teacher/notes/soumettre', { method: 'POST', body: JSON.stringify({ matiereId }) }, token),
  planning: (token: string) => apiFetch<SeanceDto[]>('/teacher/planning', {}, token),
  recordAbsence: (token: string, seanceId: string, body: { etudiantId: string; retard: boolean }) => apiFetch<AbsenceDto>(`/teacher/seances/${encodeURIComponent(seanceId)}/absences`, { method: 'POST', body: JSON.stringify(body) }, token),
};

export const adminAcademicApi = {
  notesEnAttente: (token: string) => apiFetch<EnseignantNoteDto[]>('/admin/notes/en-attente', {}, token),
  validateNotes: (token: string, matiereId: string) => apiFetch<{ validated: number }>('/admin/notes/valider', { method: 'POST', body: JSON.stringify({ matiereId }) }, token),
  absences: (token: string) => apiFetch<AbsenceDto[]>('/admin/absences', {}, token),
  cancelAbsence: (token: string, id: string) => apiFetch<{ status: string }>(`/admin/absences/${encodeURIComponent(id)}/annuler`, { method: 'PATCH' }, token),
  calculateReleve: (token: string, body: { etudiantId: string; anneeAcademique?: string }) => apiFetch<ReleveDto>('/admin/releves/calculer', { method: 'POST', body: JSON.stringify(body) }, token),
  publishReleve: (token: string, body: { etudiantId: string; anneeAcademique?: string }) => apiFetch<ReleveDto>('/admin/releves/publier', { method: 'POST', body: JSON.stringify(body) }, token),
  changeSalle: (token: string, id: string, salleId: string) => apiFetch<{ status: string }>(`/admin/seances/${encodeURIComponent(id)}/salle`, { method: 'PATCH', body: JSON.stringify({ salleId }) }, token),
};
