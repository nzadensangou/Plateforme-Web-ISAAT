package cm.isaat.plateforme.domain;

import cm.isaat.plateforme.security.UserAccount;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "etudiant")
public class Etudiant {
    @Id
    private UUID id;
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_account_id", nullable = false, unique = true)
    private UserAccount userAccount;
    @Column(nullable = false, unique = true, length = 30)
    private String matricule;
    @Column(nullable = false, length = 100) private String nom;
    @Column(nullable = false, length = 100) private String prenom;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "filiere_id", nullable = false)
    private Filiere filiere;
    @Column(nullable = false, length = 30)
    private String niveau;
    @Column(length = 180) private String email;
    @Column(name = "email_confirme", nullable = false) private boolean emailConfirme = false;
    @Column(name = "annonces_urgentes_par_email", nullable = false) private boolean annoncesUrgentesParEmail = false;
    @Column(nullable = false) private boolean actif = true;

    protected Etudiant() {}
    public Etudiant(UUID id, UserAccount userAccount, String matricule, String nom, String prenom, Filiere filiere, String niveau, String email) {
        this.id=id; this.userAccount=userAccount; this.matricule=matricule; this.nom=nom; this.prenom=prenom;
        this.filiere=filiere; this.niveau=niveau; this.email=email;
    }
    public UUID getId(){return id;} public UserAccount getUserAccount(){return userAccount;} public String getMatricule(){return matricule;}
    public String getNom(){return nom;} public String getPrenom(){return prenom;} public Filiere getFiliere(){return filiere;}
    public String getNiveau(){return niveau;} public String getEmail(){return email;} public boolean isActif(){return actif;}
    public boolean isEmailConfirme(){return emailConfirme;} public boolean isAnnoncesUrgentesParEmail(){return annoncesUrgentesParEmail;}
    public void update(String nom,String prenom,Filiere filiere,String niveau,String email,boolean actif){
        this.nom=nom; this.prenom=prenom; this.filiere=filiere; this.niveau=niveau; this.email=email; this.actif=actif;
    }
    public void setEmail(String email) { this.email = email; this.emailConfirme = false; }
    public void confirmEmail() { this.emailConfirme = true; }
    public void setUrgentEmailNotifications(boolean enabled) { this.annoncesUrgentesParEmail = enabled; }
}
