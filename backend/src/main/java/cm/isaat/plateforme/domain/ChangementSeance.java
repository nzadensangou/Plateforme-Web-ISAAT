package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "changement_seance")
public class ChangementSeance {
    @Id private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "seance_id", nullable = false) private Seance seance;
    @Column(nullable = false, length = 30) private String type;
    @Column(name = "ancienne_valeur", columnDefinition = "TEXT") private String ancienneValeur;
    @Column(name = "nouvelle_valeur", columnDefinition = "TEXT") private String nouvelleValeur;
    @Column(name = "date_changement", nullable = false) private Instant dateChangement = Instant.now();
    @Column(name = "auteur_username", nullable = false, length = 120) private String auteurUsername;

    protected ChangementSeance() {}
    public ChangementSeance(UUID id, Seance seance, String type, String ancienneValeur, String nouvelleValeur, String auteurUsername) {
        this.id=id; this.seance=seance; this.type=type; this.ancienneValeur=ancienneValeur;
        this.nouvelleValeur=nouvelleValeur; this.auteurUsername=auteurUsername;
    }
    public UUID getId(){return id;} public Seance getSeance(){return seance;} public String getType(){return type;}
    public String getAncienneValeur(){return ancienneValeur;} public String getNouvelleValeur(){return nouvelleValeur;}
    public Instant getDateChangement(){return dateChangement;} public String getAuteurUsername(){return auteurUsername;}
}
