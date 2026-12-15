package cm.isaat.plateforme.domain;

import cm.isaat.plateforme.security.UserAccount;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "profil_alumni")
public class ProfilAlumni {
    @Id private UUID id;
    @OneToOne(fetch = FetchType.LAZY) @JoinColumn(name = "user_account_id", nullable = false) private UserAccount userAccount;
    @Column(name = "ancien_etudiant_id") private UUID ancienEtudiantId;
    @Column private Integer promotion;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "filiere_id") private Filiere filiere;
    @Column(length = 160) private String profession;
    @Column(length = 160) private String entreprise;
    @Column(length = 40) private String telephone;
    @Column(name = "visible_annuaire", nullable = false) private boolean visibleAnnuaire;
    @Column(name = "email_visible", nullable = false) private boolean emailVisible;
    @Column(name = "telephone_visible", nullable = false) private boolean telephoneVisible;
    @Column(name = "cree_le", nullable = false) private Instant creeLe;

    protected ProfilAlumni() {}
    public ProfilAlumni(UUID id, UserAccount userAccount, UUID ancienEtudiantId, Integer promotion, Filiere filiere) {
        this.id=id; this.userAccount=userAccount; this.ancienEtudiantId=ancienEtudiantId; this.promotion=promotion; this.filiere=filiere;
        this.creeLe=Instant.now();
    }
    public void update(String profession, String entreprise, String telephone) {
        this.profession=profession; this.entreprise=entreprise; this.telephone=telephone;
    }
    public void setVisibility(boolean visible, boolean email, boolean telephone) {
        this.visibleAnnuaire=visible; this.emailVisible=email; this.telephoneVisible=telephone;
    }
    public UUID getId(){return id;} public UserAccount getUserAccount(){return userAccount;}
    public UUID getAncienEtudiantId(){return ancienEtudiantId;} public Integer getPromotion(){return promotion;}
    public Filiere getFiliere(){return filiere;} public String getProfession(){return profession;} public String getEntreprise(){return entreprise;}
    public String getTelephone(){return telephone;} public boolean isVisibleAnnuaire(){return visibleAnnuaire;}
    public boolean isEmailVisible(){return emailVisible;} public boolean isTelephoneVisible(){return telephoneVisible;}
    public Instant getCreeLe(){return creeLe;}
}
