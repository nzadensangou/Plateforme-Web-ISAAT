package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "absence")
public class Absence {
    public enum Statut { ACTIVE, ANNULEE }
    @Id private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "etudiant_id", nullable = false) private Etudiant etudiant;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "seance_id", nullable = false) private Seance seance;
    @Column(name = "saisie_par", nullable = false, length = 120) private String saisiePar;
    @Column(name = "date_saisie", nullable = false) private Instant dateSaisie = Instant.now();
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Statut statut = Statut.ACTIVE;
    @Column(nullable = false) private boolean retard = false;
    @Column(name = "annulee_par", length = 120) private String annuleePar;
    @Column(name = "date_annulation") private Instant dateAnnulation;

    protected Absence() {}
    public Absence(UUID id, Etudiant etudiant, Seance seance, String saisiePar, boolean retard) {
        this.id=id; this.etudiant=etudiant; this.seance=seance; this.saisiePar=saisiePar; this.retard=retard;
    }
    public UUID getId(){return id;} public Etudiant getEtudiant(){return etudiant;} public Seance getSeance(){return seance;}
    public String getSaisiePar(){return saisiePar;} public Instant getDateSaisie(){return dateSaisie;} public Statut getStatut(){return statut;}
    public boolean isRetard(){return retard;} public String getAnnuleePar(){return annuleePar;} public Instant getDateAnnulation(){return dateAnnulation;}
    public void cancel(String actor) { this.statut = Statut.ANNULEE; this.annuleePar = actor; this.dateAnnulation = Instant.now(); }
}
