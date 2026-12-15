package cm.isaat.plateforme.admin;

import cm.isaat.plateforme.audit.AuditService;
import cm.isaat.plateforme.common.BadRequestException;
import cm.isaat.plateforme.common.ResourceNotFoundException;
import cm.isaat.plateforme.domain.*;
import cm.isaat.plateforme.importing.CsvImportService;
import cm.isaat.plateforme.security.AppRole;
import cm.isaat.plateforme.security.RefreshTokenService;
import cm.isaat.plateforme.security.UserAccount;
import cm.isaat.plateforme.security.UserAccountRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
@Transactional(readOnly = true)
public class AdminService {
    private static final long PROVISIONAL_PASSWORD_DAYS = 7;

    private final DepartementRepository departements;
    private final FiliereRepository filieres;
    private final MatiereRepository matieres;
    private final SalleRepository salles;
    private final PersonnelProfileRepository personnelProfiles;
    private final EtudiantRepository etudiants;
    private final AffectationRepository affectations;
    private final UserAccountRepository users;
    private final PasswordEncoder passwordEncoder;
    private final CsvImportService csvImportService;
    private final AuditService audit;
    private final RefreshTokenService refreshTokens;

    public AdminService(DepartementRepository departements, FiliereRepository filieres, MatiereRepository matieres, SalleRepository salles,
                        PersonnelProfileRepository personnelProfiles, EtudiantRepository etudiants, AffectationRepository affectations,
                        UserAccountRepository users, PasswordEncoder passwordEncoder, CsvImportService csvImportService, AuditService audit,
                        RefreshTokenService refreshTokens) {
        this.departements = departements; this.filieres = filieres; this.matieres = matieres; this.salles = salles;
        this.personnelProfiles = personnelProfiles; this.etudiants = etudiants; this.affectations = affectations;
        this.users = users; this.passwordEncoder = passwordEncoder; this.csvImportService = csvImportService; this.audit = audit;
        this.refreshTokens = refreshTokens;
    }

    public List<AdminDtos.DepartementResponse> listDepartements() {
        return departements.findAll().stream().map(this::toDto).sorted(Comparator.comparing(AdminDtos.DepartementResponse::nom)).toList();
    }
    @Transactional
    public AdminDtos.DepartementResponse createDepartement(AdminDtos.DepartementRequest r) {
        Departement d = new Departement(UUID.randomUUID(), r.code().trim(), r.nom().trim(), r.description());
        return toDto(departements.save(d));
    }
    @Transactional
    public AdminDtos.DepartementResponse updateDepartement(UUID id, AdminDtos.DepartementRequest r) {
        Departement d = departements.findById(id).orElseThrow(() -> new ResourceNotFoundException("Département introuvable"));
        d.update(r.code().trim(), r.nom().trim(), r.description());
        return toDto(d);
    }

    public List<AdminDtos.FiliereResponse> listFilieres() {
        return filieres.findAll().stream().map(this::toDto).sorted(Comparator.comparing(AdminDtos.FiliereResponse::nom)).toList();
    }
    @Transactional
    public AdminDtos.FiliereResponse createFiliere(AdminDtos.FiliereRequest r) {
        Departement dep = departements.findById(r.departementId()).orElseThrow(() -> new BadRequestException("Département invalide"));
        Filiere f = new Filiere(UUID.randomUUID(), r.code().trim(), r.nom().trim(), r.niveau().trim(), dep, r.description(), r.objectifs(), r.debouches(), r.duree());
        return toDto(filieres.save(f));
    }
    @Transactional
    public AdminDtos.FiliereResponse updateFiliere(UUID id, AdminDtos.FiliereRequest r) {
        Filiere f = filieres.findById(id).orElseThrow(() -> new ResourceNotFoundException("Filière introuvable"));
        Departement dep = departements.findById(r.departementId()).orElseThrow(() -> new BadRequestException("Département invalide"));
        f.update(r.code().trim(), r.nom().trim(), r.niveau().trim(), dep, r.description(), r.objectifs(), r.debouches(), r.duree());
        return toDto(f);
    }

    public List<AdminDtos.MatiereResponse> listMatieres() {
        return matieres.findAll().stream().map(this::toDto).sorted(Comparator.comparing(AdminDtos.MatiereResponse::nom)).toList();
    }
    @Transactional
    public AdminDtos.MatiereResponse createMatiere(AdminDtos.MatiereRequest r) {
        Filiere f = filieres.findById(r.filiereId()).orElseThrow(() -> new BadRequestException("Filière invalide"));
        Matiere m = new Matiere(UUID.randomUUID(), r.code().trim(), r.nom().trim(), r.coefficient(), r.semestre(), f);
        m.update(r.code().trim(), r.nom().trim(), r.coefficient(), r.semestre(), f, r.archivee());
        return toDto(matieres.save(m));
    }
    @Transactional
    public AdminDtos.MatiereResponse updateMatiere(UUID id, AdminDtos.MatiereRequest r) {
        Matiere m = matieres.findById(id).orElseThrow(() -> new ResourceNotFoundException("Matière introuvable"));
        Filiere f = filieres.findById(r.filiereId()).orElseThrow(() -> new BadRequestException("Filière invalide"));
        m.update(r.code().trim(), r.nom().trim(), r.coefficient(), r.semestre(), f, r.archivee());
        return toDto(m);
    }

    public List<AdminDtos.SalleResponse> listSalles() {
        return salles.findAll().stream().map(this::toDto).sorted(Comparator.comparing(AdminDtos.SalleResponse::nom)).toList();
    }
    @Transactional
    public AdminDtos.SalleResponse createSalle(AdminDtos.SalleRequest r) {
        return toDto(salles.save(new Salle(UUID.randomUUID(), r.code().trim(), r.nom().trim(), r.capacite(), r.batiment())));
    }
    @Transactional
    public AdminDtos.SalleResponse updateSalle(UUID id, AdminDtos.SalleRequest r) {
        Salle s = salles.findById(id).orElseThrow(() -> new ResourceNotFoundException("Salle introuvable"));
        s.update(r.code().trim(), r.nom().trim(), r.capacite(), r.batiment());
        return toDto(s);
    }

    public List<AdminDtos.PersonnelAccountResponse> listPersonnelAccounts() {
        return personnelProfiles.findAll().stream().map(this::toDto).toList();
    }
    @Transactional
    public AdminDtos.PersonnelAccountResponse createPersonnelAccount(AdminDtos.PersonnelAccountRequest r, String actor) {
        AppRole role = parseRole(r.role());
        if (role == AppRole.ETUDIANT || role == AppRole.ALUMNI || role == AppRole.ENTREPRISE) {
            throw new BadRequestException("Rôle non autorisé ici");
        }
        if (role == AppRole.ADMIN_SYS && users.findAll().stream().anyMatch(u -> u.getRole() == AppRole.ADMIN_SYS)) {
            throw new BadRequestException("Un administrateur système existe déjà");
        }
        users.findByUsername(r.username().trim()).ifPresent(u -> { throw new BadRequestException("Identifiant déjà utilisé"); });
        validateProvisionalPassword(r.temporaryPassword());
        UserAccount account = new UserAccount(UUID.randomUUID(), r.username().trim(), passwordEncoder.encode(r.temporaryPassword()), role, true, true);
        account.resetTemporaryPassword(passwordEncoder.encode(r.temporaryPassword()), provisionalExpiry());
        users.save(account);
        Departement dep = r.departementId() == null ? null : departements.findById(r.departementId()).orElse(null);
        PersonnelProfile profile = new PersonnelProfile(UUID.randomUUID(), account, r.nom().trim(), r.prenom().trim(), blankToNull(r.email()), dep);
        personnelProfiles.save(profile);
        audit.record(actor, "ADMIN_SYS", "PERSONNEL_CREATE", "USER", account.getUsername(), "SUCCESS", role.name(), null);
        return toDto(profile);
    }

    public List<AdminDtos.StudentResponse> listStudents() {
        return etudiants.findAll().stream().map(this::toDto).sorted(Comparator.comparing(AdminDtos.StudentResponse::nom)).toList();
    }
    @Transactional
    public AdminDtos.StudentResponse createStudent(AdminDtos.StudentCreateRequest r, String actor) {
        if (etudiants.existsByMatricule(r.matricule().trim())) throw new BadRequestException("Matricule déjà utilisé");
        if (users.findByUsername(r.matricule().trim()).isPresent()) throw new BadRequestException("Compte déjà existant pour ce matricule");
        Filiere filiere = filieres.findById(r.filiereId()).orElseThrow(() -> new BadRequestException("Filière invalide"));
        validateProvisionalPassword(r.temporaryPassword());
        UserAccount account = new UserAccount(UUID.randomUUID(), r.matricule().trim(), passwordEncoder.encode(r.temporaryPassword()), AppRole.ETUDIANT, true, true);
        account.resetTemporaryPassword(passwordEncoder.encode(r.temporaryPassword()), provisionalExpiry());
        users.save(account);
        Etudiant e = new Etudiant(UUID.randomUUID(), account, r.matricule().trim(), r.nom().trim(), r.prenom().trim(), filiere, r.niveau().trim(), blankToNull(r.email()));
        etudiants.save(e);
        audit.record(actor, "ADMINISTRATION", "STUDENT_CREATE", "ETUDIANT", e.getMatricule(), "SUCCESS", null, null);
        return toDto(e);
    }

    @Transactional
    public void resetStudentPassword(UUID studentId, String temporaryPassword, String actor) {
        validateProvisionalPassword(temporaryPassword);
        Etudiant e = etudiants.findById(studentId).orElseThrow(() -> new ResourceNotFoundException("Étudiant introuvable"));
        e.getUserAccount().resetTemporaryPassword(passwordEncoder.encode(temporaryPassword), provisionalExpiry());
        refreshTokens.revokeAll(e.getUserAccount().getUsername());
        audit.record(actor, "ADMINISTRATION", "STUDENT_PASSWORD_RESET", "ETUDIANT", e.getMatricule(), "SUCCESS", null, null);
    }

    public CsvImportService.CsvPreview previewStudentsCsv(MultipartFile file) {
        return csvImportService.preview(file, List.of("matricule", "nom", "prenom", "filiereCode", "niveau"));
    }

    @Transactional
    public Map<String, Object> importStudentsCsv(MultipartFile file, String defaultPassword, String actor) {
        CsvImportService.ParsedCsv parsed = csvImportService.parse(file, List.of("matricule", "nom", "prenom", "filiereCode", "niveau"));
        if (!parsed.valid()) {
            return Map.of("imported", 0, "errors", parsed.errors());
        }
        validateProvisionalPassword(defaultPassword);
        int imported = 0;
        List<String> errors = new ArrayList<>();
        for (Map<String, String> row : parsed.rows()) {
            String lineNo = row.getOrDefault("__lineNo", "?");
            String matricule = value(row, "matricule");
            String nom = value(row, "nom");
            String prenom = value(row, "prenom");
            String filiereCode = value(row, "filiereCode");
            String niveau = value(row, "niveau");
            String email = value(row, "email");
            if (matricule.isBlank() || nom.isBlank() || prenom.isBlank() || filiereCode.isBlank() || niveau.isBlank()) {
                errors.add("Ligne " + lineNo + ": champs obligatoires manquants");
                continue;
            }
            if (etudiants.existsByMatricule(matricule) || users.findByUsername(matricule).isPresent()) {
                errors.add("Ligne " + lineNo + ": matricule déjà existant (" + matricule + ")");
                continue;
            }
            Filiere filiere = filieres.findAll().stream().filter(f -> f.getCode().equalsIgnoreCase(filiereCode)).findFirst().orElse(null);
            if (filiere == null) {
                errors.add("Ligne " + lineNo + ": filière inconnue (" + filiereCode + ")");
                continue;
            }
            UserAccount account = new UserAccount(UUID.randomUUID(), matricule, passwordEncoder.encode(defaultPassword), AppRole.ETUDIANT, true, true);
            account.resetTemporaryPassword(passwordEncoder.encode(defaultPassword), provisionalExpiry());
            users.save(account);
            Etudiant e = new Etudiant(UUID.randomUUID(), account, matricule, nom, prenom, filiere, niveau, blankToNull(email));
            etudiants.save(e);
            imported++;
        }
        audit.record(actor, "ADMINISTRATION", "STUDENT_IMPORT", "ETUDIANT", null, errors.isEmpty() ? "SUCCESS" : "PARTIAL", "imported=" + imported, null);
        return Map.of("imported", imported, "errors", errors);
    }

    public List<AdminDtos.AffectationResponse> listAffectations() {
        return affectations.findAll().stream().map(this::toDto).toList();
    }
    @Transactional
    public AdminDtos.AffectationResponse createAffectation(AdminDtos.AffectationRequest r) {
        UserAccount enseignant = users.findById(r.enseignantUserId()).orElseThrow(() -> new BadRequestException("Enseignant invalide"));
        if (enseignant.getRole() != AppRole.ENSEIGNANT) throw new BadRequestException("L'utilisateur n'est pas un enseignant");
        Matiere matiere = matieres.findById(r.matiereId()).orElseThrow(() -> new BadRequestException("Matière invalide"));
        Filiere filiere = filieres.findById(r.filiereId()).orElseThrow(() -> new BadRequestException("Filière invalide"));
        Affectation a = new Affectation(UUID.randomUUID(), enseignant, matiere, filiere, r.niveau().trim(), r.anneeAcademique().trim(), r.dateDebut(), r.dateFin());
        return toDto(affectations.save(a));
    }

    private AdminDtos.DepartementResponse toDto(Departement d) { return new AdminDtos.DepartementResponse(d.getId(), d.getCode(), d.getNom(), d.getDescription()); }
    private AdminDtos.FiliereResponse toDto(Filiere f) { return new AdminDtos.FiliereResponse(f.getId(), f.getCode(), f.getNom(), f.getNiveau(), f.getDepartement().getId(), f.getDepartement().getNom(), f.getDescription(), f.getObjectifs(), f.getDebouches(), f.getDuree()); }
    private AdminDtos.MatiereResponse toDto(Matiere m) { return new AdminDtos.MatiereResponse(m.getId(), m.getCode(), m.getNom(), m.getCoefficient(), m.getSemestre(), m.getFiliere().getId(), m.getFiliere().getNom(), m.isArchivee()); }
    private AdminDtos.SalleResponse toDto(Salle s) { return new AdminDtos.SalleResponse(s.getId(), s.getCode(), s.getNom(), s.getCapacite(), s.getBatiment()); }
    private AdminDtos.PersonnelAccountResponse toDto(PersonnelProfile p) {
        UserAccount u = p.getUserAccount();
        return new AdminDtos.PersonnelAccountResponse(u.getId(), u.getUsername(), u.getRole().name(), p.getNom(), p.getPrenom(), p.getEmail(), p.getDepartement() == null ? null : p.getDepartement().getId(), u.mustChangePassword(), u.isEnabled());
    }
    private AdminDtos.StudentResponse toDto(Etudiant e) {
        return new AdminDtos.StudentResponse(e.getId(), e.getMatricule(), e.getNom(), e.getPrenom(), e.getFiliere().getId(), e.getFiliere().getNom(), e.getNiveau(), e.getEmail(), e.isActif(), e.getUserAccount().mustChangePassword());
    }
    private AdminDtos.AffectationResponse toDto(Affectation a) {
        String nom = personnelProfiles.findByUserAccountId(a.getEnseignant().getId()).map(p -> p.getNom() + " " + p.getPrenom()).orElse(a.getEnseignant().getUsername());
        return new AdminDtos.AffectationResponse(a.getId(), a.getEnseignant().getId(), nom, a.getMatiere().getId(), a.getMatiere().getNom(), a.getFiliere().getId(), a.getFiliere().getNom(), a.getNiveau(), a.getAnneeAcademique(), a.getDateDebut(), a.getDateFin());
    }

    private static void validateProvisionalPassword(String password) {
        if (password == null || password.length() < 10) {
            throw new BadRequestException("Le mot de passe provisoire doit contenir au moins 10 caractères");
        }
    }
    private static Instant provisionalExpiry() { return Instant.now().plus(PROVISIONAL_PASSWORD_DAYS, ChronoUnit.DAYS); }
    private static AppRole parseRole(String value) {
        try { return AppRole.valueOf(value.trim().toUpperCase()); }
        catch (Exception e) { throw new BadRequestException("Rôle invalide"); }
    }
    private static String blankToNull(String v) { return v == null || v.isBlank() ? null : v.trim(); }
    private static String value(Map<String, String> row, String key) {
        for (Map.Entry<String, String> e : row.entrySet()) {
            if (e.getKey() != null && e.getKey().equalsIgnoreCase(key)) return e.getValue() == null ? "" : e.getValue().trim();
        }
        return "";
    }

}
