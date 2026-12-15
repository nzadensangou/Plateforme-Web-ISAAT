package cm.isaat.plateforme.domain;

import cm.isaat.plateforme.security.UserAccount;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "affectation")
public class Affectation {
    @Id
    private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "enseignant_user_id", nullable = false)
    private UserAccount enseignant;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "matiere_id", nullable = false)
    private Matiere matiere;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "filiere_id", nullable = false)
    private Filiere filiere;
    @Column(nullable = false, length = 30)
    private String niveau;
    @Column(name = "annee_academique", nullable = false, length = 20)
    private String anneeAcademique;
    @Column(name = "date_debut")
    private LocalDate dateDebut;
    @Column(name = "date_fin")
    private LocalDate dateFin;

    protected Affectation() {}
    public Affectation(UUID id, UserAccount enseignant, Matiere matiere, Filiere filiere, String niveau, String anneeAcademique, LocalDate dateDebut, LocalDate dateFin) {
        this.id=id; this.enseignant=enseignant; this.matiere=matiere; this.filiere=filiere; this.niveau=niveau;
        this.anneeAcademique=anneeAcademique; this.dateDebut=dateDebut; this.dateFin=dateFin;
    }
    public UUID getId(){return id;} public UserAccount getEnseignant(){return enseignant;} public Matiere getMatiere(){return matiere;}
    public Filiere getFiliere(){return filiere;} public String getNiveau(){return niveau;} public String getAnneeAcademique(){return anneeAcademique;}
    public LocalDate getDateDebut(){return dateDebut;} public LocalDate getDateFin(){return dateFin;}
    public void update(UserAccount enseignant,Matiere matiere,Filiere filiere,String niveau,String anneeAcademique,LocalDate dateDebut,LocalDate dateFin){
        this.enseignant=enseignant; this.matiere=matiere; this.filiere=filiere; this.niveau=niveau; this.anneeAcademique=anneeAcademique; this.dateDebut=dateDebut; this.dateFin=dateFin;
    }
}
