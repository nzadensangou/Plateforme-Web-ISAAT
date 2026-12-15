package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "ancien_etudiant")
public class AncienEtudiant {
    @Id
    private UUID id;
    @Column(length = 30)
    private String matricule;
    @Column(nullable = false, length = 100) private String nom;
    @Column(nullable = false, length = 100) private String prenom;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "filiere_id")
    private Filiere filiere;
    @Column(name = "annee_sortie")
    private Integer anneeSortie;
    @Column(length = 180) private String email;

    protected AncienEtudiant() {}
    public AncienEtudiant(UUID id, String matricule, String nom, String prenom, Filiere filiere, Integer anneeSortie, String email) {
        this.id=id; this.matricule=matricule; this.nom=nom; this.prenom=prenom; this.filiere=filiere; this.anneeSortie=anneeSortie; this.email=email;
    }
    public UUID getId(){return id;} public String getMatricule(){return matricule;} public String getNom(){return nom;} public String getPrenom(){return prenom;}
    public Filiere getFiliere(){return filiere;} public Integer getAnneeSortie(){return anneeSortie;} public String getEmail(){return email;}
}
