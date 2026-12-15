package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "contact_message")
public class ContactMessage {
    public enum Statut { NOUVEAU, EN_COURS, TRAITE }
    @Id private UUID id;
    @Column(nullable=false,length=120) private String nom;
    @Column(nullable=false,length=180) private String email;
    @Column(nullable=false,length=200) private String sujet;
    @Column(nullable=false,columnDefinition="TEXT") private String message;
    @Enumerated(EnumType.STRING) @Column(nullable=false,length=30) private Statut statut = Statut.NOUVEAU;
    @Column(name="note_interne", columnDefinition="TEXT") private String noteInterne;
    @Column(name="created_at", nullable=false) private Instant createdAt = Instant.now();
    protected ContactMessage() {}
    public ContactMessage(UUID id, String nom, String email, String sujet, String message) {
        this.id=id; this.nom=nom; this.email=email; this.sujet=sujet; this.message=message;
    }
    public UUID getId(){return id;} public String getNom(){return nom;} public String getEmail(){return email;}
    public String getSujet(){return sujet;} public String getMessage(){return message;} public Statut getStatut(){return statut;}
    public String getNoteInterne(){return noteInterne;} public Instant getCreatedAt(){return createdAt;}
    public void updateStatut(Statut statut, String noteInterne){ this.statut=statut; this.noteInterne=noteInterne; }
}
