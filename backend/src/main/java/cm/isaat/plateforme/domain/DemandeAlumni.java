package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "demande_alumni")
public class DemandeAlumni {
    public enum Statut { EN_ATTENTE, VALIDEE, REFUSEE }

    @Id private UUID id;
    @Column(nullable = false, length = 100) private String nom;
    @Column(nullable = false, length = 100) private String prenom;
    @Column(name = "filiere_id") private UUID filiereId;
    @Column(name = "annee_sortie") private Integer anneeSortie;
    @Column(nullable = false, length = 180) private String email;
    @Column(length = 40) private String telephone;
    @Column(name = "ancien_etudiant_id") private UUID ancienEtudiantId;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Statut statut;
    @Column(name = "motif_refus", columnDefinition = "text") private String motifRefus;
    @Column(name = "cree_le", nullable = false) private Instant creeLe;

    protected DemandeAlumni() {}
    public DemandeAlumni(UUID id, String nom, String prenom, UUID filiereId, Integer anneeSortie,
                         String email, String telephone, UUID ancienEtudiantId) {
        this.id=id; this.nom=nom; this.prenom=prenom; this.filiereId=filiereId; this.anneeSortie=anneeSortie;
        this.email=email; this.telephone=telephone; this.ancienEtudiantId=ancienEtudiantId;
        this.statut=Statut.EN_ATTENTE; this.creeLe=Instant.now();
    }
    public void validate(UUID matchedId) { this.statut=Statut.VALIDEE; this.ancienEtudiantId=matchedId; }
    public void refuse(String motif) { this.statut=Statut.REFUSEE; this.motifRefus=motif; }
    public UUID getId(){return id;} public String getNom(){return nom;} public String getPrenom(){return prenom;}
    public UUID getFiliereId(){return filiereId;} public Integer getAnneeSortie(){return anneeSortie;}
    public String getEmail(){return email;} public String getTelephone(){return telephone;}
    public UUID getAncienEtudiantId(){return ancienEtudiantId;} public Statut getStatut(){return statut;}
    public String getMotifRefus(){return motifRefus;} public Instant getCreeLe(){return creeLe;}
}
