package cm.isaat.plateforme.academic;

import cm.isaat.plateforme.audit.AuditService;
import cm.isaat.plateforme.common.BadRequestException;
import cm.isaat.plateforme.common.ResourceNotFoundException;
import cm.isaat.plateforme.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.time.LocalDate;
import java.util.*;

@Service
@Transactional(readOnly = true)
public class AcademicService {
    private final EtudiantRepository etudiants;
    private final PersonnelProfileRepository personnel;
    private final AffectationRepository affectations;
    private final MatiereRepository matieres;
    private final SalleRepository salles;
    private final EvaluationRepository evaluations;
    private final NoteRepository notes;
    private final SeanceRepository seances;
    private final ChangementSeanceRepository changements;
    private final AbsenceRepository absences;
    private final ReleveAnnuelRepository releves;
    private final AuditService audit;

    public AcademicService(EtudiantRepository etudiants, PersonnelProfileRepository personnel,
                           AffectationRepository affectations, MatiereRepository matieres, SalleRepository salles,
                           EvaluationRepository evaluations, NoteRepository notes, SeanceRepository seances,
                           ChangementSeanceRepository changements, AbsenceRepository absences,
                           ReleveAnnuelRepository releves, AuditService audit) {
        this.etudiants = etudiants;
        this.personnel = personnel;
        this.affectations = affectations;
        this.matieres = matieres;
        this.salles = salles;
        this.evaluations = evaluations;
        this.notes = notes;
        this.seances = seances;
        this.changements = changements;
        this.absences = absences;
        this.releves = releves;
        this.audit = audit;
    }

    private Etudiant requireStudent(String username) {
        Etudiant e = etudiants.findByUserAccountUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Profil étudiant introuvable"));
        if (!e.isActif()) throw new BadRequestException("Compte étudiant inactif");
        return e;
    }

    private PersonnelProfile requireTeacher(String username) {
        return personnel.findByUserAccountUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Profil enseignant introuvable"));
    }

    private void requireTeacherMatiere(PersonnelProfile teacher, UUID matiereId) {
        boolean allowed = affectations.findByEnseignantId(teacher.getUserAccount().getId()).stream()
                .anyMatch(a -> a.getMatiere().getId().equals(matiereId));
        if (!allowed) throw new BadRequestException("Cette matière n'est pas affectée à cet enseignant");
    }

    private String teacherName(UUID matiereId, UUID filiereId, String niveau) {
        return affectations.findFirstByMatiereIdAndFiliereIdAndNiveau(matiereId, filiereId, niveau)
                .flatMap(a -> personnel.findByUserAccountId(a.getEnseignant().getId()))
                .map(p -> p.getNom() + " " + p.getPrenom())
                .orElse("Enseignant non renseigné");
    }

    private String currentAcademicYear() {
        LocalDate now = LocalDate.now();
        return now.getMonthValue() >= 9
                ? now.getYear() + "-" + (now.getYear() + 1)
                : (now.getYear() - 1) + "-" + now.getYear();
    }

    public AcademicDtos.StudentMe me(String username) {
        Etudiant e = requireStudent(username);
        String next = seances.findFirstByFiliereIdAndNiveauAndDateSeanceGreaterThanEqualAndStatutOrderByDateSeanceAscHeureDebutAsc(
                        e.getFiliere().getId(), e.getNiveau(), LocalDate.now(), Seance.Statut.ACTIVE)
                .map(s -> s.getDateSeance() + " " + s.getHeureDebut() + " · " + s.getMatiere().getNom())
                .orElse(null);
        return new AcademicDtos.StudentMe(e.getId(), e.getMatricule(), e.getNom(), e.getPrenom(), e.getFiliere().getNom(),
                e.getNiveau(), e.getEmail(), e.isEmailConfirme(), e.isAnnoncesUrgentesParEmail(), next);
    }

    public List<AcademicDtos.SeanceDto> planning(String username, LocalDate from, LocalDate to) {
        Etudiant e = requireStudent(username);
        return seances.findByFiliereIdAndNiveauAndDateSeanceBetweenOrderByDateSeanceAscHeureDebutAsc(
                        e.getFiliere().getId(), e.getNiveau(), from, to)
                .stream().map(this::toSeance).toList();
    }

    public List<AcademicDtos.ChangementDto> changements(String username) {
        Etudiant e = requireStudent(username);
        return changements.findByDateChangementAfterOrderByDateChangementDesc(Instant.now().minus(7, java.time.temporal.ChronoUnit.DAYS))
                .stream()
                .filter(c -> c.getSeance().getFiliere().getId().equals(e.getFiliere().getId())
                        && c.getSeance().getNiveau().equals(e.getNiveau()))
                .map(c -> new AcademicDtos.ChangementDto(c.getId(), c.getDateChangement(), c.getType(),
                        c.getAncienneValeur(), c.getNouvelleValeur(), c.getSeance().getMatiere().getNom(), c.getSeance().getDateSeance()))
                .toList();
    }

    public List<AcademicDtos.NoteDto> notes(String username) {
        Etudiant e = requireStudent(username);
        return notes.findByEtudiantId(e.getId()).stream()
                .filter(n -> n.getStatut() == Note.Statut.VALIDE)
                .map(this::toNote)
                .toList();
    }

    public AcademicDtos.ReleveDto releve(String username, String annee) {
        Etudiant e = requireStudent(username);
        String year = annee == null || annee.isBlank() ? currentAcademicYear() : annee;
        ReleveAnnuel r = releves.findByEtudiantIdAndAnneeAcademiqueAndStatut(e.getId(), year, ReleveAnnuel.Statut.PUBLIE)
                .orElseThrow(() -> new ResourceNotFoundException("Relevé annuel non publié"));
        return toReleve(r);
    }

    public List<AcademicDtos.AbsenceDto> absences(String username) {
        Etudiant e = requireStudent(username);
        return absences.findByEtudiantIdAndStatutOrderByDateSaisieDesc(e.getId(), Absence.Statut.ACTIVE)
                .stream().map(this::toAbsence).toList();
    }

    @Transactional
    public void updateEmail(String username, String email) {
        Etudiant e = requireStudent(username);
        if (email == null || !email.contains("@")) throw new BadRequestException("Adresse email invalide");
        e.setEmail(email.trim());
    }

    @Transactional
    public void confirmEmail(String username) {
        requireStudent(username).confirmEmail();
    }

    @Transactional
    public void updateNotifications(String username, boolean enabled) {
        requireStudent(username).setUrgentEmailNotifications(enabled);
    }

    public List<AcademicDtos.EnseignantMatiereDto> mesMatieres(String username) {
        PersonnelProfile teacher = requireTeacher(username);
        return affectations.findByEnseignantId(teacher.getUserAccount().getId()).stream()
                .map(a -> new AcademicDtos.EnseignantMatiereDto(a.getMatiere().getId(), a.getMatiere().getCode(),
                        a.getMatiere().getNom(), a.getFiliere().getNom(), a.getNiveau()))
                .sorted(java.util.Comparator.comparing(AcademicDtos.EnseignantMatiereDto::nom))
                .toList();
    }

    public List<AcademicDtos.EtudiantCoursDto> etudiantsMatiere(String username, UUID matiereId) {
        PersonnelProfile teacher = requireTeacher(username);
        requireTeacherMatiere(teacher, matiereId);
        Affectation affectation = affectations.findByEnseignantId(teacher.getUserAccount().getId()).stream()
                .filter(a -> a.getMatiere().getId().equals(matiereId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Affectation introuvable"));
        return etudiants.findByFiliereIdAndNiveau(affectation.getFiliere().getId(), affectation.getNiveau()).stream()
                .map(e -> new AcademicDtos.EtudiantCoursDto(e.getId(), e.getMatricule(), e.getNom(), e.getPrenom()))
                .sorted(java.util.Comparator.comparing(AcademicDtos.EtudiantCoursDto::matricule))
                .toList();
    }

    public List<AcademicDtos.EvaluationDto> evaluations(String username, UUID matiereId) {
        requireTeacherMatiere(requireTeacher(username), matiereId);
        return evaluations.findByMatiereIdOrderByDateCreationAsc(matiereId).stream().map(this::toEvaluation).toList();
    }

    @Transactional
    public AcademicDtos.EvaluationDto createEvaluation(String username, UUID matiereId, String intitule, BigDecimal poids) {
        PersonnelProfile teacher = requireTeacher(username);
        requireTeacherMatiere(teacher, matiereId);
        validateEvaluation(intitule, poids);
        List<Evaluation> existing = evaluations.findByMatiereIdOrderByDateCreationAsc(matiereId);
        if (existing.stream().anyMatch(Evaluation::isFigee)) throw new BadRequestException("Évaluations figées, modification refusée");
        BigDecimal total = existing.stream().map(Evaluation::getPoids).reduce(BigDecimal.ZERO, BigDecimal::add).add(poids);
        if (total.compareTo(BigDecimal.valueOf(100)) > 0) throw new BadRequestException("Le total des poids dépasse 100 %");
        Matiere matiere = matieres.findById(matiereId).orElseThrow(() -> new ResourceNotFoundException("Matière introuvable"));
        Evaluation created = evaluations.save(new Evaluation(UUID.randomUUID(), matiere, intitule.trim(), poids, username));
        return toEvaluation(created);
    }

    @Transactional
    public AcademicDtos.EvaluationDto updateEvaluation(String username, UUID id, String intitule, BigDecimal poids) {
        PersonnelProfile teacher = requireTeacher(username);
        Evaluation evaluation = evaluations.findById(id).orElseThrow(() -> new ResourceNotFoundException("Évaluation introuvable"));
        requireTeacherMatiere(teacher, evaluation.getMatiere().getId());
        validateEvaluation(intitule, poids);
        List<Evaluation> existing = evaluations.findByMatiereIdOrderByDateCreationAsc(evaluation.getMatiere().getId());
        BigDecimal total = existing.stream()
                .filter(e -> !e.getId().equals(id))
                .map(Evaluation::getPoids)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .add(poids);
        if (total.compareTo(BigDecimal.valueOf(100)) > 0) throw new BadRequestException("Le total des poids dépasse 100 %");
        evaluation.update(intitule.trim(), poids);
        return toEvaluation(evaluation);
    }

    public List<AcademicDtos.EnseignantNoteDto> teacherNotes(String username, UUID evaluationId) {
        PersonnelProfile teacher = requireTeacher(username);
        Evaluation evaluation = evaluations.findById(evaluationId).orElseThrow(() -> new ResourceNotFoundException("Évaluation introuvable"));
        requireTeacherMatiere(teacher, evaluation.getMatiere().getId());
        return notes.findByEvaluationId(evaluationId).stream().map(this::toTeacherNote).toList();
    }

    @Transactional
    public AcademicDtos.EnseignantNoteDto saveNote(String username, UUID etudiantId, UUID evaluationId, BigDecimal valeur) {
        PersonnelProfile teacher = requireTeacher(username);
        Evaluation evaluation = evaluations.findById(evaluationId).orElseThrow(() -> new ResourceNotFoundException("Évaluation introuvable"));
        requireTeacherMatiere(teacher, evaluation.getMatiere().getId());
        if (evaluation.isFigee()) throw new BadRequestException("Notes figées");
        if (valeur == null || valeur.compareTo(BigDecimal.ZERO) < 0 || valeur.compareTo(BigDecimal.valueOf(20)) > 0) {
            throw new BadRequestException("La note doit être comprise entre 0 et 20");
        }
        Etudiant student = etudiants.findById(etudiantId).orElseThrow(() -> new ResourceNotFoundException("Étudiant introuvable"));
        if (!student.getFiliere().getId().equals(evaluation.getMatiere().getFiliere().getId())) {
            throw new BadRequestException("Étudiant hors de cette filière");
        }
        Note note = notes.findByEtudiantIdAndEvaluationId(etudiantId, evaluationId).orElse(null);
        if (note == null) {
            note = notes.save(new Note(UUID.randomUUID(), student, evaluation, valeur, username));
        } else {
            note.updateValeur(valeur);
        }
        audit.record(username, "ENSEIGNANT", "NOTE_SAISIE", "NOTE", note.getId().toString(), "SUCCESS",
                valeur.toString(), null);
        return toTeacherNote(note);
    }

    @Transactional
    public int submitNotes(String username, UUID matiereId) {
        PersonnelProfile teacher = requireTeacher(username);
        requireTeacherMatiere(teacher, matiereId);
        List<UUID> evaluationIds = evaluations.findByMatiereIdOrderByDateCreationAsc(matiereId).stream().map(Evaluation::getId).toList();
        List<Note> drafts = notes.findAll().stream()
                .filter(n -> evaluationIds.contains(n.getEvaluation().getId()) && n.getStatut() == Note.Statut.BROUILLON)
                .toList();
        drafts.forEach(Note::submit);
        audit.record(username, "ENSEIGNANT", "NOTE_SOUMISSION", "MATIERE", matiereId.toString(), "SUCCESS",
                "notes=" + drafts.size(), null);
        return drafts.size();
    }

    public List<AcademicDtos.SeanceDto> teacherPlanning(String username, LocalDate from, LocalDate to) {
        PersonnelProfile teacher = requireTeacher(username);
        Map<UUID, Seance> unique = new LinkedHashMap<>();
        affectations.findByEnseignantId(teacher.getUserAccount().getId()).forEach(a ->
                seances.findByFiliereIdAndNiveauAndDateSeanceBetweenOrderByDateSeanceAscHeureDebutAsc(
                                a.getFiliere().getId(), a.getNiveau(), from, to)
                        .forEach(s -> unique.putIfAbsent(s.getId(), s)));
        return unique.values().stream().map(this::toSeance).toList();
    }

    @Transactional
    public AcademicDtos.AbsenceDto recordAbsence(String username, UUID seanceId, UUID etudiantId, boolean retard) {
        PersonnelProfile teacher = requireTeacher(username);
        Seance seance = seances.findById(seanceId).orElseThrow(() -> new ResourceNotFoundException("Séance introuvable"));
        requireTeacherMatiere(teacher, seance.getMatiere().getId());
        Etudiant student = etudiants.findById(etudiantId).orElseThrow(() -> new ResourceNotFoundException("Étudiant introuvable"));
        if (!student.getFiliere().getId().equals(seance.getFiliere().getId()) || !student.getNiveau().equals(seance.getNiveau())) {
            throw new BadRequestException("Étudiant hors de cette classe");
        }
        if (absences.findByEtudiantIdAndSeanceId(etudiantId, seanceId).isPresent()) {
            throw new BadRequestException("Absence déjà saisie pour cette séance");
        }
        Absence created = absences.save(new Absence(UUID.randomUUID(), student, seance, username, retard));
        audit.record(username, "ENSEIGNANT", retard ? "RETARD_SAISIE" : "ABSENCE_SAISIE", "ABSENCE", created.getId().toString(),
                "SUCCESS", seance.getDateSeance().toString(), null);
        return toAbsence(created);
    }

    public List<AcademicDtos.EnseignantNoteDto> notesEnAttente() {
        return notes.findAll().stream()
                .filter(n -> n.getStatut() == Note.Statut.SOUMIS)
                .map(this::toTeacherNote)
                .toList();
    }

    @Transactional
    public int validateNotes(String username, UUID matiereId) {
        List<UUID> evaluationIds = evaluations.findByMatiereIdOrderByDateCreationAsc(matiereId).stream().map(Evaluation::getId).toList();
        List<Note> submitted = notes.findAll().stream()
                .filter(n -> evaluationIds.contains(n.getEvaluation().getId()) && n.getStatut() == Note.Statut.SOUMIS)
                .toList();
        submitted.forEach(n -> n.validate(username));
        evaluations.findByMatiereIdOrderByDateCreationAsc(matiereId).forEach(Evaluation::freeze);
        audit.record(username, "ADMINISTRATION", "NOTE_VALIDATION", "MATIERE", matiereId.toString(), "SUCCESS",
                "notes=" + submitted.size(), null);
        return submitted.size();
    }

    public List<AcademicDtos.AbsenceDto> absences() {
        return absences.findAll().stream().map(this::toAbsence).toList();
    }

    @Transactional
    public void cancelAbsence(String username, UUID absenceId) {
        Absence absence = absences.findById(absenceId).orElseThrow(() -> new ResourceNotFoundException("Absence introuvable"));
        if (absence.getStatut() == Absence.Statut.ANNULEE) throw new BadRequestException("Absence déjà annulée");
        absence.cancel(username);
        audit.record(username, "ADMINISTRATION", "ABSENCE_ANNULATION", "ABSENCE", absenceId.toString(), "SUCCESS", null, null);
    }

    @Transactional
    public AcademicDtos.ReleveDto calculateReleve(String username, UUID etudiantId, String annee) {
        Etudiant student = etudiants.findById(etudiantId).orElseThrow(() -> new ResourceNotFoundException("Étudiant introuvable"));
        String year = annee == null || annee.isBlank() ? currentAcademicYear() : annee;
        BigDecimal moyenne = weightedAverage(notes.findByEtudiantId(etudiantId).stream()
                .filter(n -> n.getStatut() == Note.Statut.VALIDE)
                .toList());
        ReleveAnnuel releve = releves.findByEtudiantIdAndAnneeAcademique(etudiantId, year).orElse(null);
        if (releve == null) {
            releve = new ReleveAnnuel(UUID.randomUUID(), student, year, moyenne, null, null);
        } else {
            releve.update(moyenne, releve.getRang(), releve.getEffectifClasse());
        }
        ReleveAnnuel saved = releves.save(releve);
        audit.record(username, "ADMINISTRATION", "RELEVE_CALCUL", "RELEVE", saved.getId().toString(), "SUCCESS", year, null);
        return toReleve(saved);
    }

    @Transactional
    public AcademicDtos.ReleveDto publishReleve(String username, UUID etudiantId, String annee) {
        String year = annee == null || annee.isBlank() ? currentAcademicYear() : annee;
        ReleveAnnuel releve = releves.findByEtudiantIdAndAnneeAcademique(etudiantId, year)
                .orElseThrow(() -> new ResourceNotFoundException("Relevé introuvable"));
        releve.publish(username);
        audit.record(username, "ADMINISTRATION", "RELEVE_PUBLICATION", "RELEVE", releve.getId().toString(), "SUCCESS", year, null);
        return toReleve(releve);
    }

    @Transactional
    public void changeSalle(String username, UUID seanceId, UUID salleId) {
        Seance seance = seances.findById(seanceId).orElseThrow(() -> new ResourceNotFoundException("Séance introuvable"));
        Salle salle = salles.findById(salleId).orElseThrow(() -> new ResourceNotFoundException("Salle introuvable"));
        String oldValue = seance.getSalle() == null ? "Aucune salle" : seance.getSalle().getCode();
        seance.changeSalle(salle);
        changements.save(new ChangementSeance(UUID.randomUUID(), seance, "SALLE", oldValue, salle.getCode(), username));
        audit.record(username, "ADMINISTRATION", "SEANCE_SALLE_CHANGEMENT", "SEANCE", seanceId.toString(), "SUCCESS",
                oldValue + " -> " + salle.getCode(), null);
    }

    private void validateEvaluation(String intitule, BigDecimal poids) {
        if (intitule == null || intitule.isBlank()) throw new BadRequestException("Intitulé requis");
        if (poids == null || poids.compareTo(BigDecimal.ZERO) <= 0 || poids.compareTo(BigDecimal.valueOf(100)) > 0) {
            throw new BadRequestException("Poids invalide");
        }
    }

    private BigDecimal weightedAverage(List<Note> items) {
        BigDecimal total = BigDecimal.ZERO;
        BigDecimal weight = BigDecimal.ZERO;
        for (Note n : items) {
            BigDecimal w = n.getEvaluation().getPoids().multiply(n.getEvaluation().getMatiere().getCoefficient());
            total = total.add(n.getValeur().multiply(w));
            weight = weight.add(w);
        }
        return weight.signum() == 0 ? null : total.divide(weight, 2, RoundingMode.HALF_UP);
    }

    private AcademicDtos.SeanceDto toSeance(Seance s) {
        return new AcademicDtos.SeanceDto(s.getId(), s.getDateSeance(), s.getHeureDebut(), s.getHeureFin(),
                s.getMatiere().getNom(), s.getFiliere().getNom(), s.getNiveau(),
                s.getSalle() == null ? null : s.getSalle().getCode(), s.getType().name(), s.getStatut().name(),
                teacherName(s.getMatiere().getId(), s.getFiliere().getId(), s.getNiveau()), s.getConsigne());
    }

    private AcademicDtos.NoteDto toNote(Note n) {
        return new AcademicDtos.NoteDto(n.getId(), n.getEvaluation().getMatiere().getId(), n.getEvaluation().getMatiere().getNom(),
                n.getEvaluation().getIntitule(), n.getValeur(), n.getEvaluation().getPoids(), n.getDateValidation());
    }

    private AcademicDtos.EnseignantNoteDto toTeacherNote(Note n) {
        return new AcademicDtos.EnseignantNoteDto(n.getId(), n.getEtudiant().getId(), n.getEtudiant().getMatricule(),
                n.getEtudiant().getNom(), n.getEtudiant().getPrenom(), n.getEvaluation().getId(), n.getEvaluation().getIntitule(),
                n.getValeur(), n.getStatut().name(), n.getEvaluation().getMatiere().getId(), n.getEvaluation().getMatiere().getNom());
    }

    private AcademicDtos.AbsenceDto toAbsence(Absence a) {
        return new AcademicDtos.AbsenceDto(a.getId(), a.getSeance().getDateSeance(), a.getSeance().getHeureDebut(),
                a.getSeance().getMatiere().getNom(), a.isRetard(), a.getStatut().name(), a.getDateSaisie());
    }

    private AcademicDtos.EvaluationDto toEvaluation(Evaluation e) {
        return new AcademicDtos.EvaluationDto(e.getId(), e.getIntitule(), e.getPoids(), e.isFigee());
    }

    private AcademicDtos.ReleveDto toReleve(ReleveAnnuel r) {
        Etudiant e = r.getEtudiant();
        List<AcademicDtos.NoteDto> lines = notes.findByEtudiantId(e.getId()).stream()
                .filter(n -> n.getStatut() == Note.Statut.VALIDE)
                .map(this::toNote)
                .toList();
        return new AcademicDtos.ReleveDto(r.getId(), e.getMatricule(), e.getNom(), e.getPrenom(), e.getFiliere().getNom(),
                e.getNiveau(), r.getAnneeAcademique(), r.getMoyenne(), r.getRang(), r.getEffectifClasse(),
                r.getStatut().name(), r.getDatePublication(), lines);
    }
}
