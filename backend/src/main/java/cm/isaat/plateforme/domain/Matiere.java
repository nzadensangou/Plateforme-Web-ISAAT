package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "matiere")
public class Matiere {
    @Id
    private UUID id;
    @Column(nullable = false, unique = true, length = 30)
    private String code;
    @Column(nullable = false, length = 150)
    private String nom;
    @Column(nullable = false, precision = 4, scale = 2)
    private BigDecimal coefficient = BigDecimal.ONE;
    @Column(length = 30)
    private String semestre;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "filiere_id", nullable = false)
    private Filiere filiere;
    @Column(nullable = false)
    private boolean archivee = false;

    protected Matiere() {}
    public Matiere(UUID id, String code, String nom, BigDecimal coefficient, String semestre, Filiere filiere) {
        this.id=id; this.code=code; this.nom=nom; this.coefficient=coefficient; this.semestre=semestre; this.filiere=filiere;
    }
    public UUID getId(){return id;} public String getCode(){return code;} public String getNom(){return nom;}
    public BigDecimal getCoefficient(){return coefficient;} public String getSemestre(){return semestre;}
    public Filiere getFiliere(){return filiere;} public boolean isArchivee(){return archivee;}
    public void update(String code,String nom,BigDecimal coefficient,String semestre,Filiere filiere,boolean archivee){
        this.code=code; this.nom=nom; this.coefficient=coefficient; this.semestre=semestre; this.filiere=filiere; this.archivee=archivee;
    }
}
