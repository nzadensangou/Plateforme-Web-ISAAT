package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "page_contenu")
public class PageContenu {
    public enum Statut { BROUILLON, PUBLIE }
    @Id private UUID id;
    @Column(nullable = false, unique = true, length = 80) private String slug;
    @Column(name = "titre_fr", nullable = false, length = 200) private String titreFr;
    @Column(name = "titre_en", length = 200) private String titreEn;
    @Column(name = "contenu_fr", nullable = false, columnDefinition = "text") private String contenuFr;
    @Column(name = "contenu_en", columnDefinition = "text") private String contenuEn;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Statut statut = Statut.BROUILLON;
    @Column(name = "publie_le") private Instant publieLe;
    @Column(name = "maj_le", nullable = false) private Instant majLe = Instant.now();
    @Column(name = "maj_par", length = 120) private String majPar;

    protected PageContenu() {}
    public PageContenu(UUID id, String slug, String titreFr, String titreEn, String contenuFr, String contenuEn, String majPar) {
        this.id=id; this.slug=slug; this.titreFr=titreFr; this.titreEn=titreEn; this.contenuFr=contenuFr; this.contenuEn=contenuEn; this.majPar=majPar;
    }
    public void update(String titreFr, String titreEn, String contenuFr, String contenuEn, String majPar) {
        this.titreFr=titreFr; this.titreEn=titreEn; this.contenuFr=contenuFr; this.contenuEn=contenuEn; this.majPar=majPar; this.majLe=Instant.now();
    }
    public void publish() { this.statut = Statut.PUBLIE; this.publieLe = Instant.now(); this.majLe = Instant.now(); }
    public void draft() { this.statut = Statut.BROUILLON; this.majLe = Instant.now(); }
    public void restore(String titreFr, String titreEn, String contenuFr, String contenuEn, String statut, String majPar) {
        this.titreFr=titreFr; this.titreEn=titreEn; this.contenuFr=contenuFr; this.contenuEn=contenuEn;
        this.statut = Statut.valueOf(statut); this.majPar=majPar; this.majLe=Instant.now();
        if (this.statut == Statut.PUBLIE && this.publieLe == null) this.publieLe = Instant.now();
    }
    public UUID getId(){return id;} public String getSlug(){return slug;} public String getTitreFr(){return titreFr;}
    public String getTitreEn(){return titreEn;} public String getContenuFr(){return contenuFr;} public String getContenuEn(){return contenuEn;}
    public Statut getStatut(){return statut;} public Instant getPublieLe(){return publieLe;} public Instant getMajLe(){return majLe;} public String getMajPar(){return majPar;}
}
