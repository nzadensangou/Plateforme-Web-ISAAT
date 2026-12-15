package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

@Entity
@Table(name = "seance")
public class Seance {
    public enum Type { COURS, EXAMEN, RATTRAPAGE }
    public enum Statut { ACTIVE, ANNULEE }
    @Id private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "matiere_id", nullable = false) private Matiere matiere;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "filiere_id", nullable = false) private Filiere filiere;
    @Column(nullable = false, length = 30) private String niveau;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "salle_id") private Salle salle;
    @Column(name = "date_seance", nullable = false) private LocalDate dateSeance;
    @Column(name = "heure_debut", nullable = false) private LocalTime heureDebut;
    @Column(name = "heure_fin", nullable = false) private LocalTime heureFin;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 30) private Type type;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Statut statut = Statut.ACTIVE;
    @Column(name = "motif_annulation", columnDefinition = "TEXT") private String motifAnnulation;
    @Column(columnDefinition = "TEXT") private String consigne;
    @Column(name = "created_at", nullable = false) private Instant createdAt = Instant.now();

    protected Seance() {}
    public Seance(UUID id, Matiere matiere, Filiere filiere, String niveau, Salle salle, LocalDate dateSeance,
                  LocalTime heureDebut, LocalTime heureFin, Type type, String consigne) {
        this.id=id; this.matiere=matiere; this.filiere=filiere; this.niveau=niveau; this.salle=salle;
        this.dateSeance=dateSeance; this.heureDebut=heureDebut; this.heureFin=heureFin; this.type=type; this.consigne=consigne;
    }
    public UUID getId(){return id;} public Matiere getMatiere(){return matiere;} public Filiere getFiliere(){return filiere;}
    public String getNiveau(){return niveau;} public Salle getSalle(){return salle;} public LocalDate getDateSeance(){return dateSeance;}
    public LocalTime getHeureDebut(){return heureDebut;} public LocalTime getHeureFin(){return heureFin;} public Type getType(){return type;}
    public Statut getStatut(){return statut;} public String getMotifAnnulation(){return motifAnnulation;} public String getConsigne(){return consigne;}
    public void changeSalle(Salle salle) { this.salle = salle; }
    public void updateHeures(LocalTime debut, LocalTime fin) { this.heureDebut = debut; this.heureFin = fin; }
    public void cancel(String motif) { this.statut = Statut.ANNULEE; this.motifAnnulation = motif; }
}
