package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "evaluation")
public class Evaluation {
    @Id private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "matiere_id", nullable = false)
    private Matiere matiere;
    @Column(nullable = false, length = 120) private String intitule;
    @Column(nullable = false, precision = 5, scale = 2) private BigDecimal poids;
    @Column(name = "cree_par", nullable = false, length = 120) private String creePar;
    @Column(name = "date_creation", nullable = false) private Instant dateCreation = Instant.now();
    @Column(nullable = false) private boolean figee = false;

    protected Evaluation() {}
    public Evaluation(UUID id, Matiere matiere, String intitule, BigDecimal poids, String creePar) {
        this.id = id; this.matiere = matiere; this.intitule = intitule; this.poids = poids; this.creePar = creePar;
    }
    public UUID getId(){return id;} public Matiere getMatiere(){return matiere;} public String getIntitule(){return intitule;}
    public BigDecimal getPoids(){return poids;} public String getCreePar(){return creePar;} public Instant getDateCreation(){return dateCreation;}
    public boolean isFigee(){return figee;}
    public void update(String intitule, BigDecimal poids) {
        if (figee) throw new IllegalStateException("Évaluation figée");
        this.intitule = intitule; this.poids = poids;
    }
    public void freeze() { this.figee = true; }
}
