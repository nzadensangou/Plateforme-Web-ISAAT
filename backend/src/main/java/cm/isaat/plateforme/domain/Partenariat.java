package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "partenariat")
public class Partenariat {
    public enum AuteurType { ALUMNI, ENTREPRISE }
    public enum Statut { RECUE, EN_ETUDE, ACCEPTEE, REFUSEE }

    @Id private UUID id;
    @Enumerated(EnumType.STRING) @Column(name = "auteur_type", nullable = false, length = 20) private AuteurType auteurType;
    @Column(name = "auteur_id", nullable = false) private UUID auteurId;
    @Column(nullable = false, length = 240) private String objet;
    @Column(columnDefinition = "text") private String description;
    @Column(name = "type_collaboration", length = 120) private String typeCollaboration;
    @Column(nullable = false, length = 240) private String contact;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Statut statut;
    @Column(name = "note_interne", columnDefinition = "text") private String noteInterne;
    @Column(name = "cree_le", nullable = false) private Instant creeLe;

    protected Partenariat() {}
    public Partenariat(UUID id, AuteurType type, UUID auteurId, String objet, String description,
                       String typeCollaboration, String contact) {
        this.id=id; this.auteurType=type; this.auteurId=auteurId; this.objet=objet; this.description=description;
        this.typeCollaboration=typeCollaboration; this.contact=contact; this.statut=Statut.RECUE; this.creeLe=Instant.now();
    }
    public void updateStatut(Statut statut, String noteInterne) { this.statut=statut; this.noteInterne=noteInterne; }
    public UUID getId(){return id;} public AuteurType getAuteurType(){return auteurType;} public UUID getAuteurId(){return auteurId;}
    public String getObjet(){return objet;} public String getDescription(){return description;} public String getTypeCollaboration(){return typeCollaboration;}
    public String getContact(){return contact;} public Statut getStatut(){return statut;} public String getNoteInterne(){return noteInterne;}
    public Instant getCreeLe(){return creeLe;}
}
