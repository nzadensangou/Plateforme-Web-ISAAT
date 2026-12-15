package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "releve_annuel")
public class ReleveAnnuel {
    public enum Statut { CALCULE, PUBLIE }
    @Id private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "etudiant_id", nullable = false) private Etudiant etudiant;
    @Column(name = "annee_academique", nullable = false, length = 20) private String anneeAcademique;
    @Column(precision = 5, scale = 2) private BigDecimal moyenne;
    @Column private Integer rang;
    @Column(name = "effectif_classe") private Integer effectifClasse;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Statut statut = Statut.CALCULE;
    @Column(name = "date_publication") private Instant datePublication;
    @Column(name = "publie_par", length = 120) private String publiePar;

    protected ReleveAnnuel() {}
    public ReleveAnnuel(UUID id, Etudiant etudiant, String anneeAcademique, BigDecimal moyenne, Integer rang, Integer effectifClasse) {
        this.id=id; this.etudiant=etudiant; this.anneeAcademique=anneeAcademique; this.moyenne=moyenne; this.rang=rang; this.effectifClasse=effectifClasse;
    }
    public UUID getId(){return id;} public Etudiant getEtudiant(){return etudiant;} public String getAnneeAcademique(){return anneeAcademique;}
    public BigDecimal getMoyenne(){return moyenne;} public Integer getRang(){return rang;} public Integer getEffectifClasse(){return effectifClasse;}
    public Statut getStatut(){return statut;} public Instant getDatePublication(){return datePublication;} public String getPubliePar(){return publiePar;}
    public void update(BigDecimal moyenne, Integer rang, Integer effectifClasse) {
        this.moyenne = moyenne; this.rang = rang; this.effectifClasse = effectifClasse;
    }
    public void publish(String actor) { this.statut = Statut.PUBLIE; this.datePublication = Instant.now(); this.publiePar = actor; }
}
