package cm.isaat.plateforme.partners;

import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.util.UUID;

public class PartnerDtos {
    public record AlumniRequestInput(@NotBlank String nom, @NotBlank String prenom, UUID filiereId,
                                     Integer anneeSortie, @NotBlank @Email String email, String telephone) {}
    public record AlumniRequestDto(UUID id, String nom, String prenom, UUID filiereId, Integer anneeSortie,
                                   String email, String telephone, UUID ancienEtudiantId, String statut, String motifRefus) {}
    public record ProfileInput(String profession, String entreprise, String telephone, boolean visibleAnnuaire,
                               boolean emailVisible, boolean telephoneVisible) {}
    public record ProfileDto(UUID id, String matricule, String nom, String prenom, Integer promotion, String filiere,
                             String profession, String entreprise, String telephone, boolean visibleAnnuaire,
                             boolean emailVisible, boolean telephoneVisible) {}
    public record DirectoryEntryDto(UUID id, String nom, String prenom, Integer promotion, String filiere,
                                    String profession, String entreprise, String email, String telephone) {}
    public record CompanyInput(@NotBlank String raisonSociale, String secteur, String ville, @NotBlank String contactNom,
                               @NotBlank @Email String contactEmail) {}
    public record CompanyDto(UUID id, String raisonSociale, String secteur, String ville, String contactNom,
                             String contactEmail, String statut, String motifSuspension, String username) {}
    public record OfferInput(@NotBlank String titre, @NotBlank String type, String description, String lieu,
                             LocalDate dateLimite, @NotBlank String contactNom, @NotBlank @Email String contactEmail,
                             String contactTelephone) {}
    public record OfferDto(UUID id, String titre, String type, String description, String lieu, LocalDate dateLimite,
                           String contactNom, String contactEmail, String contactTelephone, String statut,
                           String entreprise, String auteur, String motifRetrait) {}
    public record PartnershipInput(@NotBlank String objet, String description, String typeCollaboration,
                                   @NotBlank String contact) {}
    public record PartnershipDto(UUID id, String objet, String description, String typeCollaboration, String contact,
                                 String statut, String noteInterne, String auteur, String auteurType) {}
    public record HistoryDto(UUID id, String action, String detail, String auteurUsername, String dateAction) {}
    public record ActivationInput(@NotBlank String token, @NotBlank @Size(min = 12) String newPassword) {}
    public record ForgotInput(@NotBlank @Email String email) {}
    public record MotifInput(String motif) {}
    public record PartnershipStatusInput(@NotBlank String statut, String noteInterne) {}
    public record UsernameInput(@NotBlank String username, String motif) {}
}
