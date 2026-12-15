package cm.isaat.plateforme.domain;

import cm.isaat.plateforme.security.UserAccount;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "personnel_profile")
public class PersonnelProfile {
    @Id
    private UUID id;
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_account_id", nullable = false, unique = true)
    private UserAccount userAccount;
    @Column(nullable = false, length = 100) private String nom;
    @Column(nullable = false, length = 100) private String prenom;
    @Column(length = 180) private String email;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "departement_id")
    private Departement departement;

    protected PersonnelProfile() {}
    public PersonnelProfile(UUID id, UserAccount userAccount, String nom, String prenom, String email, Departement departement) {
        this.id=id; this.userAccount=userAccount; this.nom=nom; this.prenom=prenom; this.email=email; this.departement=departement;
    }
    public UUID getId(){return id;} public UserAccount getUserAccount(){return userAccount;}
    public String getNom(){return nom;} public String getPrenom(){return prenom;}
    public String getEmail(){return email;} public Departement getDepartement(){return departement;}
    public void update(String nom,String prenom,String email,Departement departement){ this.nom=nom; this.prenom=prenom; this.email=email; this.departement=departement; }
}
