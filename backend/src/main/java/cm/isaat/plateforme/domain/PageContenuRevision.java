package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "page_contenu_revision")
public class PageContenuRevision {
    @Id private UUID id;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "page_id", nullable = false) private PageContenu page;
    @Column(name = "titre_fr", nullable = false, length = 200) private String titreFr;
    @Column(name = "titre_en", length = 200) private String titreEn;
    @Column(name = "contenu_fr", nullable = false, columnDefinition = "text") private String contenuFr;
    @Column(name = "contenu_en", columnDefinition = "text") private String contenuEn;
    @Column(nullable = false, length = 20) private String statut;
    @Column(length = 255) private String note;
    @Column(name = "cree_le", nullable = false) private Instant creeLe = Instant.now();
    @Column(name = "cree_par", length = 120) private String creePar;

    protected PageContenuRevision() {}
    public PageContenuRevision(UUID id, PageContenu page, String titreFr, String titreEn, String contenuFr, String contenuEn, String statut, String note, String creePar) {
        this.id=id; this.page=page; this.titreFr=titreFr; this.titreEn=titreEn; this.contenuFr=contenuFr; this.contenuEn=contenuEn; this.statut=statut; this.note=note; this.creePar=creePar;
    }
    public UUID getId(){return id;} public PageContenu getPage(){return page;} public String getTitreFr(){return titreFr;}
    public String getTitreEn(){return titreEn;} public String getContenuFr(){return contenuFr;} public String getContenuEn(){return contenuEn;}
    public String getStatut(){return statut;} public String getNote(){return note;} public Instant getCreeLe(){return creeLe;} public String getCreePar(){return creePar;}
}
