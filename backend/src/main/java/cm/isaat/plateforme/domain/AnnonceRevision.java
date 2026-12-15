package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "annonce_revision")
public class AnnonceRevision {
    @Id private UUID id;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "annonce_id", nullable = false) private Annonce annonce;
    @Column(name="titre_fr", nullable=false,length=200) private String titreFr;
    @Column(name="titre_en", length=200) private String titreEn;
    @Column(name="contenu_fr", nullable=false,columnDefinition="TEXT") private String contenuFr;
    @Column(name="contenu_en", columnDefinition="TEXT") private String contenuEn;
    @Column(nullable=false,length=50) private String audience;
    @Column(nullable=false) private boolean urgent;
    @Column(nullable=false,length=30) private String statut;
    @Column(length=120) private String note;
    @Column(name="cree_le", nullable=false) private Instant creeLe = Instant.now();
    @Column(name="cree_par", length=120) private String creePar;
    protected AnnonceRevision() {}
    public AnnonceRevision(UUID id, Annonce annonce, String titreFr, String titreEn, String contenuFr, String contenuEn, String audience, boolean urgent, String statut, String note, String creePar) {
        this.id=id; this.annonce=annonce; this.titreFr=titreFr; this.titreEn=titreEn; this.contenuFr=contenuFr; this.contenuEn=contenuEn; this.audience=audience; this.urgent=urgent; this.statut=statut; this.note=note; this.creePar=creePar;
    }
    public UUID getId(){return id;} public Annonce getAnnonce(){return annonce;} public String getTitreFr(){return titreFr;} public String getTitreEn(){return titreEn;}
    public String getContenuFr(){return contenuFr;} public String getContenuEn(){return contenuEn;} public String getAudience(){return audience;} public boolean isUrgent(){return urgent;}
    public String getStatut(){return statut;} public String getNote(){return note;} public Instant getCreeLe(){return creeLe;} public String getCreePar(){return creePar;}
}
