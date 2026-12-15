package cm.isaat.plateforme.admin;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

public class AdminDtos {
    public record DepartementRequest(@NotBlank @Size(max=30) String code, @NotBlank @Size(max=150) String nom, String description) {}
    public record DepartementResponse(UUID id, String code, String nom, String description) {}

    public record FiliereRequest(@NotBlank @Size(max=30) String code, @NotBlank @Size(max=150) String nom, @NotBlank @Size(max=50) String niveau,
                                 @NotNull UUID departementId, String description, String objectifs, String debouches, @Size(max=50) String duree) {}
    public record FiliereResponse(UUID id, String code, String nom, String niveau, UUID departementId, String departementNom,
                                  String description, String objectifs, String debouches, String duree) {}

    public record MatiereRequest(@NotBlank @Size(max=30) String code, @NotBlank @Size(max=150) String nom,
                                 @NotNull @DecimalMin("0.25") BigDecimal coefficient, @Size(max=30) String semestre,
                                 @NotNull UUID filiereId, boolean archivee) {}
    public record MatiereResponse(UUID id, String code, String nom, BigDecimal coefficient, String semestre, UUID filiereId, String filiereNom, boolean archivee) {}

    public record SalleRequest(@NotBlank @Size(max=30) String code, @NotBlank @Size(max=100) String nom, @Min(1) Integer capacite, @Size(max=100) String batiment) {}
    public record SalleResponse(UUID id, String code, String nom, Integer capacite, String batiment) {}

    public record PersonnelAccountRequest(@NotBlank @Size(max=120) String username, @NotBlank @Size(min=10, max=72) String temporaryPassword,
                                          @NotBlank String role, @NotBlank @Size(max=100) String nom, @NotBlank @Size(max=100) String prenom,
                                          @Email @Size(max=180) String email, UUID departementId) {}
    public record PersonnelAccountResponse(UUID id, String username, String role, String nom, String prenom, String email, UUID departementId, boolean mustChangePassword, boolean enabled) {}

    public record StudentCreateRequest(@NotBlank @Size(max=30) String matricule, @NotBlank @Size(max=100) String nom, @NotBlank @Size(max=100) String prenom,
                                       @NotNull UUID filiereId, @NotBlank @Size(max=30) String niveau, @Email @Size(max=180) String email,
                                       @NotBlank @Size(min=10, max=72) String temporaryPassword) {}
    public record StudentResponse(UUID id, String matricule, String nom, String prenom, UUID filiereId, String filiereNom, String niveau, String email, boolean actif, boolean mustChangePassword) {}

    public record AffectationRequest(@NotNull UUID enseignantUserId, @NotNull UUID matiereId, @NotNull UUID filiereId,
                                     @NotBlank @Size(max=30) String niveau, @NotBlank @Size(max=20) String anneeAcademique,
                                     LocalDate dateDebut, LocalDate dateFin) {}
    public record AffectationResponse(UUID id, UUID enseignantUserId, String enseignantNom, UUID matiereId, String matiereNom,
                                      UUID filiereId, String filiereNom, String niveau, String anneeAcademique, LocalDate dateDebut, LocalDate dateFin) {}
}
