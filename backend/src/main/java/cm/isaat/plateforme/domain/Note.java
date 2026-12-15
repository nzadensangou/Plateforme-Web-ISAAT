package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "note")
public class Note {
    public enum Statut { BROUILLON, SOUMIS, VALIDE }
    @Id private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "etudiant_id", nullable = false)
    private Etudiant etudiant;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "evaluation_id", nullable = false)
    private Evaluation evaluation;
    @Column(nullable = false, precision = 4, scale = 2) private BigDecimal valeur;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Statut statut = Statut.BROUILLON;
    @Column(name = "saisi_par", nullable = false, length = 120) private String saisiPar;
    @Column(name = "date_saisie", nullable = false) private Instant dateSaisie = Instant.now();
    @Column(name = "validee_par", length = 120) private String valideePar;
    @Column(name = "date_validation") private Instant dateValidation;

    protected Note() {}
    public Note(UUID id, Etudiant etudiant, Evaluation evaluation, BigDecimal valeur, String saisiPar) {
        this.id=id; this.etudiant=etudiant; this.evaluation=evaluation; this.valeur=valeur; this.saisiPar=saisiPar;
    }
    public UUID getId(){return id;} public Etudiant getEtudiant(){return etudiant;} public Evaluation getEvaluation(){return evaluation;}
    public BigDecimal getValeur(){return valeur;} public Statut getStatut(){return statut;} public String getSaisiPar(){return saisiPar;}
    public Instant getDateSaisie(){return dateSaisie;} public String getValideePar(){return valideePar;} public Instant getDateValidation(){return dateValidation;}
    public void updateValeur(BigDecimal valeur) {
        if (statut != Statut.BROUILLON) throw new IllegalStateException("Note non modifiable");
        this.valeur = valeur; this.dateSaisie = Instant.now();
    }
    public void submit() {
        if (statut != Statut.BROUILLON) throw new IllegalStateException("Note déjà soumise");
        this.statut = Statut.SOUMIS;
    }
    public void validate(String actor) {
        if (statut != Statut.SOUMIS) throw new IllegalStateException("Note non soumise");
        this.statut = Statut.VALIDE; this.valideePar = actor; this.dateValidation = Instant.now();
    }
}
