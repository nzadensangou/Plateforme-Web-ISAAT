package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "resultat_concours")
public class ResultatConcours {
    public enum Statut { ADMIS, LISTE_ATTENTE }
    @Id private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name="concours_id", nullable=false) private Concours concours;
    @Column(nullable=false,length=100) private String nom;
    @Column(nullable=false,length=100) private String prenom;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name="filiere_id") private Filiere filiere;
    @Enumerated(EnumType.STRING) @Column(nullable=false,length=30) private Statut statut;
    @Column(name="publie_le") private Instant publieLe;
    protected ResultatConcours() {}
    public ResultatConcours(UUID id, Concours concours, String nom, String prenom, Filiere filiere, Statut statut) {
        this.id=id; this.concours=concours; this.nom=nom; this.prenom=prenom; this.filiere=filiere; this.statut=statut; this.publieLe=Instant.now();
    }
    public UUID getId(){return id;} public Concours getConcours(){return concours;} public String getNom(){return nom;} public String getPrenom(){return prenom;}
    public Filiere getFiliere(){return filiere;} public Statut getStatut(){return statut;} public Instant getPublieLe(){return publieLe;}
}
