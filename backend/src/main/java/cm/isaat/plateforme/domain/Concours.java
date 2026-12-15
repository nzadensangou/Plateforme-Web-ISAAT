package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "concours")
public class Concours {
    public enum Statut { BROUILLON, PUBLIE }
    @Id private UUID id;
    @Column(nullable=false) private Integer annee;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name="filiere_id") private Filiere filiere;
    @Column(name="titre_fr", nullable=false,length=200) private String titreFr;
    @Column(name="titre_en", length=200) private String titreEn;
    @Column(name="description_fr", columnDefinition="TEXT") private String descriptionFr;
    @Column(name="description_en", columnDefinition="TEXT") private String descriptionEn;
    @Column(name="date_limite") private LocalDate dateLimite;
    @Column(name="date_concours") private LocalDate dateConcours;
    @Column(columnDefinition="TEXT") private String centres;
    @Column(name="frais_inscription", precision=12, scale=2) private BigDecimal fraisInscription;
    @Column(name="dossier_requis", columnDefinition="TEXT") private String dossierRequis;
    @Enumerated(EnumType.STRING) @Column(nullable=false,length=30) private Statut statut = Statut.BROUILLON;
    @Column(name="publie_le") private Instant publieLe;
    protected Concours() {}
    public Concours(UUID id,Integer annee,Filiere filiere,String titreFr,String titreEn,String descriptionFr,String descriptionEn,LocalDate dateLimite,LocalDate dateConcours,String centres,BigDecimal fraisInscription,String dossierRequis){
        this.id=id; this.annee=annee; this.filiere=filiere; this.titreFr=titreFr; this.titreEn=titreEn; this.descriptionFr=descriptionFr; this.descriptionEn=descriptionEn;
        this.dateLimite=dateLimite; this.dateConcours=dateConcours; this.centres=centres; this.fraisInscription=fraisInscription; this.dossierRequis=dossierRequis;
    }
    public UUID getId(){return id;} public Integer getAnnee(){return annee;} public Filiere getFiliere(){return filiere;}
    public String getTitreFr(){return titreFr;} public String getTitreEn(){return titreEn;} public String getDescriptionFr(){return descriptionFr;}
    public String getDescriptionEn(){return descriptionEn;} public LocalDate getDateLimite(){return dateLimite;} public LocalDate getDateConcours(){return dateConcours;}
    public String getCentres(){return centres;} public BigDecimal getFraisInscription(){return fraisInscription;} public String getDossierRequis(){return dossierRequis;}
    public Statut getStatut(){return statut;} public Instant getPublieLe(){return publieLe;}
    public void publish(){ this.statut=Statut.PUBLIE; this.publieLe=Instant.now(); }
}
