package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "annonce")
public class Annonce {
    public enum Statut { BROUILLON, PUBLIE, ARCHIVE }
    @Id private UUID id;
    @Column(name="titre_fr", nullable=false,length=200) private String titreFr;
    @Column(name="titre_en", length=200) private String titreEn;
    @Column(name="contenu_fr", nullable=false,columnDefinition="TEXT") private String contenuFr;
    @Column(name="contenu_en", columnDefinition="TEXT") private String contenuEn;
    @Column(nullable=false,length=50) private String audience = "PUBLIC";
    @Column(nullable=false) private boolean urgent = false;
    @Enumerated(EnumType.STRING) @Column(nullable=false,length=30) private Statut statut = Statut.BROUILLON;
    @Column(name="publie_le") private Instant publieLe;
    @Column(name="auteur_username", length=120) private String auteurUsername;
    @Column(name="created_at", nullable=false) private Instant createdAt = Instant.now();
    @Column(name="maj_le", nullable=false) private Instant majLe = Instant.now();
    @Column(name="maj_par", length=120) private String majPar;
    protected Annonce() {}
    public Annonce(UUID id,String titreFr,String titreEn,String contenuFr,String contenuEn,String audience,boolean urgent,String auteurUsername){
        this.id=id; this.titreFr=titreFr; this.titreEn=titreEn; this.contenuFr=contenuFr; this.contenuEn=contenuEn;
        this.audience=audience; this.urgent=urgent; this.auteurUsername=auteurUsername; this.majPar=auteurUsername;
    }
    public UUID getId(){return id;} public String getTitreFr(){return titreFr;} public String getTitreEn(){return titreEn;}
    public String getContenuFr(){return contenuFr;} public String getContenuEn(){return contenuEn;} public String getAudience(){return audience;}
    public boolean isUrgent(){return urgent;} public Statut getStatut(){return statut;} public Instant getPublieLe(){return publieLe;}
    public String getAuteurUsername(){return auteurUsername;} public Instant getCreatedAt(){return createdAt;}
    public Instant getMajLe(){return majLe;} public String getMajPar(){return majPar;}
    public void update(String titreFr,String titreEn,String contenuFr,String contenuEn,String audience,boolean urgent,String actor){
        this.titreFr=titreFr; this.titreEn=titreEn; this.contenuFr=contenuFr; this.contenuEn=contenuEn; this.audience=audience; this.urgent=urgent; this.majLe=Instant.now(); this.majPar=actor;
    }
    public void publish(String actor){ this.statut=Statut.PUBLIE; this.publieLe=Instant.now(); this.majLe=Instant.now(); this.majPar=actor; }
    public void draft(String actor){ this.statut=Statut.BROUILLON; this.majLe=Instant.now(); this.majPar=actor; }
    public void archive(String actor){ this.statut=Statut.ARCHIVE; this.majLe=Instant.now(); this.majPar=actor; }
    public void restore(String titreFr,String titreEn,String contenuFr,String contenuEn,String audience,boolean urgent,Statut statut,String actor){
        this.titreFr=titreFr; this.titreEn=titreEn; this.contenuFr=contenuFr; this.contenuEn=contenuEn; this.audience=audience; this.urgent=urgent; this.statut=statut; this.majLe=Instant.now(); this.majPar=actor;
    }
}
