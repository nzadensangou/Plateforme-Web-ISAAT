package cm.isaat.plateforme.domain;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;
@Entity @Table(name = "document_telechargeable")
public class DocumentTelechargeable {
    public enum Statut { BROUILLON, PUBLIE }
    @Id private UUID id;
    @Column(name="titre_fr", nullable=false, length=200) private String titreFr;
    @Column(name="titre_en", length=200) private String titreEn;
    @Column(length=80) private String categorie;
    @Column(name="nom_fichier", nullable=false, length=255) private String nomFichier;
    @Column(name="nom_stocke", nullable=false, length=255) private String nomStocke;
    @Column(name="content_type", nullable=false, length=120) private String contentType;
    @Column(nullable=false) private long taille;
    @Enumerated(EnumType.STRING) @Column(nullable=false, length=20) private Statut statut = Statut.BROUILLON;
    @Column(name="publie_le") private Instant publieLe;
    @Column(name="cree_le", nullable=false) private Instant creeLe = Instant.now();
    @Column(name="cree_par", length=120) private String creePar;
    protected DocumentTelechargeable() {}
    public DocumentTelechargeable(UUID id,String titreFr,String titreEn,String categorie,String nomFichier,String nomStocke,String contentType,long taille,String creePar){
        this.id=id;this.titreFr=titreFr;this.titreEn=titreEn;this.categorie=categorie;this.nomFichier=nomFichier;this.nomStocke=nomStocke;this.contentType=contentType;this.taille=taille;this.creePar=creePar;
    }
    public void publish(){ this.statut=Statut.PUBLIE; this.publieLe=Instant.now(); }
    public void draft(){ this.statut=Statut.BROUILLON; }
    public UUID getId(){return id;} public String getTitreFr(){return titreFr;} public String getTitreEn(){return titreEn;}
    public String getCategorie(){return categorie;} public String getNomFichier(){return nomFichier;} public String getNomStocke(){return nomStocke;}
    public String getContentType(){return contentType;} public long getTaille(){return taille;} public Statut getStatut(){return statut;}
    public Instant getPublieLe(){return publieLe;} public Instant getCreeLe(){return creeLe;}
}
