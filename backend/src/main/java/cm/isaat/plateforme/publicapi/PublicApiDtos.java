package cm.isaat.plateforme.publicapi;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.Instant;
import java.util.UUID;

public class PublicApiDtos {
    public record FilierePublic(UUID id, String code, String nom, String niveau, String departement, String description, String objectifs, String debouches, String duree) {}
    public record AnnoncePublic(UUID id, String titreFr, String titreEn, String contenuFr, String contenuEn, boolean urgent, Instant publieLe) {}
    public record FaqPublic(UUID id, String questionFr, String questionEn, String reponseFr, String reponseEn, String categorie) {}
    public record ConcoursPublic(UUID id, Integer annee, String filiereNom, String titreFr, String titreEn, String descriptionFr, String descriptionEn,
                                 LocalDate dateLimite, LocalDate dateConcours, String centres, BigDecimal fraisInscription, String dossierRequis) {}
    public record ResultatPublic(UUID id, String nom, String prenom, String filiereNom, String statut) {}
    public record OpportunitePublic(UUID id, String type, String titreFr, String titreEn, String descriptionFr, String descriptionEn,
                                    String entreprise, String lieu, LocalDate dateDebut, LocalDate dateFin, LocalDate dateLimite) {}
    public record SearchResult(String categorie, String titre, String description, String href) {}
    public record ContactRequest(@NotBlank @Size(max=120) String nom, @NotBlank @Email @Size(max=180) String email,
                                 @NotBlank @Size(max=200) String sujet, @NotBlank @Size(max=4000) String message) {}
}
