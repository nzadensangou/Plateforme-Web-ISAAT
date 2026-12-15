package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "opportunite")
public class Opportunite {
    public enum Type { STAGE, EMPLOI }

    @Id private UUID id;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Type type;
    @Column(name = "titre_fr", nullable = false, length = 240) private String titreFr;
    @Column(name = "titre_en", length = 240) private String titreEn;
    @Column(name = "description_fr", columnDefinition = "text") private String descriptionFr;
    @Column(name = "description_en", columnDefinition = "text") private String descriptionEn;
    @Column(nullable = false, length = 200) private String entreprise;
    @Column(length = 160) private String lieu;
    @Column(name = "date_debut") private LocalDate dateDebut;
    @Column(name = "date_fin") private LocalDate dateFin;
    @Column(name = "date_limite") private LocalDate dateLimite;
    @Column(nullable = false, length = 20) private String statut;
    @Column(name = "publie_le") private Instant publieLe;

    protected Opportunite() {}

    public UUID getId(){return id;} public Type getType(){return type;} public String getTitreFr(){return titreFr;} public String getTitreEn(){return titreEn;}
    public String getDescriptionFr(){return descriptionFr;} public String getDescriptionEn(){return descriptionEn;} public String getEntreprise(){return entreprise;}
    public String getLieu(){return lieu;} public LocalDate getDateDebut(){return dateDebut;} public LocalDate getDateFin(){return dateFin;}
    public LocalDate getDateLimite(){return dateLimite;} public String getStatut(){return statut;} public Instant getPublieLe(){return publieLe;}
}
