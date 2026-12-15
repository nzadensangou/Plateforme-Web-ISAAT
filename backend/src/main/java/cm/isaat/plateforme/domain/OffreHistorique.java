package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "offre_historique")
public class OffreHistorique {
    @Id private UUID id;
    @Column(name = "offre_id", nullable = false) private UUID offreId;
    @Column(nullable = false, length = 40) private String action;
    @Column(columnDefinition = "text") private String detail;
    @Column(name = "auteur_username", length = 120) private String auteurUsername;
    @Column(name = "date_action", nullable = false) private Instant dateAction;

    protected OffreHistorique() {}
    public OffreHistorique(UUID id, UUID offreId, String action, String detail, String auteurUsername) {
        this.id=id; this.offreId=offreId; this.action=action; this.detail=detail;
        this.auteurUsername=auteurUsername; this.dateAction=Instant.now();
    }
    public UUID getId(){return id;} public UUID getOffreId(){return offreId;} public String getAction(){return action;}
    public String getDetail(){return detail;} public String getAuteurUsername(){return auteurUsername;} public Instant getDateAction(){return dateAction;}
}
