package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "offre")
public class Offre {
    public enum Type { STAGE, EMPLOI, PFE }
    public enum Statut { EN_ATTENTE, VALIDEE, CLOTUREE, EXPIREE, REFUSEE, RETIREE }
    public enum AuteurType { ALUMNI, ENTREPRISE }

    @Id private UUID id;
    @Column(nullable = false, length = 240) private String titre;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Type type;
    @Column(columnDefinition = "text") private String description;
    @Column(length = 160) private String lieu;
    @Column(name = "date_limite") private LocalDate dateLimite;
    @Column(name = "contact_nom", nullable = false, length = 120) private String contactNom;
    @Column(name = "contact_email", nullable = false, length = 180) private String contactEmail;
    @Column(name = "contact_telephone", length = 40) private String contactTelephone;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Statut statut;
    @Column(name = "motif_retrait", columnDefinition = "text") private String motifRetrait;
    @Enumerated(EnumType.STRING) @Column(name = "auteur_type", nullable = false, length = 20) private AuteurType auteurType;
    @Column(name = "auteur_id", nullable = false) private UUID auteurId;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "entreprise_id") private Entreprise entreprise;
    @Column(name = "cree_le", nullable = false) private Instant creeLe;
    @Column(name = "modifie_le", nullable = false) private Instant modifieLe;

    protected Offre() {}
    public Offre(UUID id, String titre, Type type, String description, String lieu, LocalDate dateLimite,
                 String contactNom, String contactEmail, String contactTelephone, AuteurType auteurType,
                 UUID auteurId, Entreprise entreprise) {
        this.id=id; this.titre=titre; this.type=type; this.description=description; this.lieu=lieu;
        this.dateLimite=dateLimite; this.contactNom=contactNom; this.contactEmail=contactEmail;
        this.contactTelephone=contactTelephone; this.auteurType=auteurType; this.auteurId=auteurId;
        this.entreprise=entreprise; this.statut=Statut.EN_ATTENTE; this.creeLe=Instant.now(); this.modifieLe=Instant.now();
    }
    public void update(String titre, Type type, String description, String lieu, LocalDate dateLimite,
                       String contactNom, String contactEmail, String contactTelephone) {
        this.titre=titre; this.type=type; this.description=description; this.lieu=lieu; this.dateLimite=dateLimite;
        this.contactNom=contactNom; this.contactEmail=contactEmail; this.contactTelephone=contactTelephone;
        this.modifieLe=Instant.now();
    }
    public void validate(){ this.statut=Statut.VALIDEE; this.modifieLe=Instant.now(); }
    public void refuse(){ this.statut=Statut.REFUSEE; this.modifieLe=Instant.now(); }
    public void close(){ this.statut=Statut.CLOTUREE; this.modifieLe=Instant.now(); }
    public void expire(){ this.statut=Statut.EXPIREE; this.modifieLe=Instant.now(); }
    public void withdraw(String motif){ this.statut=Statut.RETIREE; this.motifRetrait=motif; this.modifieLe=Instant.now(); }
    public UUID getId(){return id;} public String getTitre(){return titre;} public Type getType(){return type;}
    public String getDescription(){return description;} public String getLieu(){return lieu;} public LocalDate getDateLimite(){return dateLimite;}
    public String getContactNom(){return contactNom;} public String getContactEmail(){return contactEmail;} public String getContactTelephone(){return contactTelephone;}
    public Statut getStatut(){return statut;} public String getMotifRetrait(){return motifRetrait;} public AuteurType getAuteurType(){return auteurType;}
    public UUID getAuteurId(){return auteurId;} public Entreprise getEntreprise(){return entreprise;}
    public Instant getCreeLe(){return creeLe;} public Instant getModifieLe(){return modifieLe;}
}
