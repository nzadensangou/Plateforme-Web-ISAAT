package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "filiere")
public class Filiere {
    @Id
    private UUID id;
    @Column(nullable = false, unique = true, length = 30)
    private String code;
    @Column(nullable = false, length = 150)
    private String nom;
    @Column(nullable = false, length = 50)
    private String niveau;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "departement_id", nullable = false)
    private Departement departement;
    @Column(columnDefinition = "TEXT") private String description;
    @Column(columnDefinition = "TEXT") private String objectifs;
    @Column(columnDefinition = "TEXT") private String debouches;
    @Column(length = 50) private String duree;

    protected Filiere() {}
    public Filiere(UUID id, String code, String nom, String niveau, Departement departement,
                   String description, String objectifs, String debouches, String duree) {
        this.id=id; this.code=code; this.nom=nom; this.niveau=niveau; this.departement=departement;
        this.description=description; this.objectifs=objectifs; this.debouches=debouches; this.duree=duree;
    }
    public UUID getId(){return id;} public String getCode(){return code;} public String getNom(){return nom;}
    public String getNiveau(){return niveau;} public Departement getDepartement(){return departement;}
    public String getDescription(){return description;} public String getObjectifs(){return objectifs;}
    public String getDebouches(){return debouches;} public String getDuree(){return duree;}
    public void update(String code,String nom,String niveau,Departement departement,String description,String objectifs,String debouches,String duree){
        this.code=code; this.nom=nom; this.niveau=niveau; this.departement=departement;
        this.description=description; this.objectifs=objectifs; this.debouches=debouches; this.duree=duree;
    }
}
