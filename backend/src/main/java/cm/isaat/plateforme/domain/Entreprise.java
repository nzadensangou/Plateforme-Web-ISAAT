package cm.isaat.plateforme.domain;

import cm.isaat.plateforme.security.UserAccount;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "entreprise")
public class Entreprise {
    public enum Statut { ACTIF, SUSPENDU }

    @Id private UUID id;
    @Column(name = "raison_sociale", nullable = false, unique = true, length = 200) private String raisonSociale;
    @Column(length = 120) private String secteur;
    @Column(length = 120) private String ville;
    @Column(name = "contact_nom", nullable = false, length = 120) private String contactNom;
    @Column(name = "contact_email", nullable = false, length = 180) private String contactEmail;
    @OneToOne(fetch = FetchType.LAZY) @JoinColumn(name = "user_account_id") private UserAccount userAccount;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Statut statut;
    @Column(name = "motif_suspension", columnDefinition = "text") private String motifSuspension;
    @Column(name = "cree_le", nullable = false) private Instant creeLe;

    protected Entreprise() {}
    public Entreprise(UUID id, String raisonSociale, String secteur, String ville, String contactNom,
                      String contactEmail, UserAccount userAccount) {
        this.id=id; this.raisonSociale=raisonSociale; this.secteur=secteur; this.ville=ville;
        this.contactNom=contactNom; this.contactEmail=contactEmail; this.userAccount=userAccount;
        this.statut=Statut.ACTIF; this.creeLe=Instant.now();
    }
    public void update(String raisonSociale, String secteur, String ville, String contactNom, String contactEmail) {
        this.raisonSociale=raisonSociale; this.secteur=secteur; this.ville=ville;
        this.contactNom=contactNom; this.contactEmail=contactEmail;
    }
    public void suspend(String motif) { this.statut=Statut.SUSPENDU; this.motifSuspension=motif; }
    public void reactivate() { this.statut=Statut.ACTIF; this.motifSuspension=null; }
    public UUID getId(){return id;} public String getRaisonSociale(){return raisonSociale;} public String getSecteur(){return secteur;}
    public String getVille(){return ville;} public String getContactNom(){return contactNom;} public String getContactEmail(){return contactEmail;}
    public UserAccount getUserAccount(){return userAccount;} public Statut getStatut(){return statut;}
    public String getMotifSuspension(){return motifSuspension;} public Instant getCreeLe(){return creeLe;}
}
