package cm.isaat.plateforme.academic;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;

public class AcademicDtos {
    public record StudentMe(UUID id, String matricule, String nom, String prenom, String filiere, String niveau,
                            String email, boolean emailConfirme, boolean annoncesUrgentesParEmail, String prochainCours) {}
    public record SeanceDto(UUID id, LocalDate date, LocalTime debut, LocalTime fin, String matiere, String filiere,
                            String niveau, String salle, String type, String statut, String enseignant, String consigne) {}
    public record ChangementDto(UUID id, Instant date, String type, String ancienneValeur, String nouvelleValeur,
                                String matiere, LocalDate dateSeance) {}
    public record NoteDto(UUID id, UUID matiereId, String matiere, String evaluation, BigDecimal valeur,
                          BigDecimal poids, Instant dateValidation) {}
    public record AbsenceDto(UUID id, LocalDate date, LocalTime debut, String matiere, boolean retard,
                             String statut, Instant dateSaisie) {}
    public record ReleveDto(UUID id, String matricule, String nom, String prenom, String filiere, String niveau,
                            String anneeAcademique, BigDecimal moyenne, Integer rang, Integer effectifClasse,
                            String statut, Instant datePublication, List<NoteDto> notes) {}
    public record EvaluationDto(UUID id, String intitule, BigDecimal poids, boolean figee) {}
    public record EnseignantNoteDto(UUID id, UUID etudiantId, String matricule, String nom, String prenom,
                                    UUID evaluationId, String evaluation, BigDecimal valeur, String statut,
                                    UUID matiereId, String matiere) {}
    public record EnseignantMatiereDto(UUID id, String code, String nom, String filiere, String niveau) {}
    public record EtudiantCoursDto(UUID id, String matricule, String nom, String prenom) {}
    public record NoteSaveRequest(UUID etudiantId, UUID evaluationId, BigDecimal valeur) {}
    public record EvaluationSaveRequest(String intitule, BigDecimal poids) {}
    public record AbsenceSaveRequest(UUID etudiantId, boolean retard) {}
    public record MatiereRequest(UUID matiereId) {}
    public record EmailRequest(String email) {}
    public record NotificationRequest(boolean annoncesUrgentesParEmail) {}
    public record ReleveRequest(UUID etudiantId, String anneeAcademique) {}
    public record SalleChangeRequest(UUID salleId) {}
}
