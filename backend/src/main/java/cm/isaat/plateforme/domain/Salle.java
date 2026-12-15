package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "salle")
public class Salle {
    @Id
    private UUID id;
    @Column(nullable = false, unique = true, length = 30)
    private String code;
    @Column(nullable = false, length = 100)
    private String nom;
    private Integer capacite;
    @Column(length = 100)
    private String batiment;

    protected Salle() {}
    public Salle(UUID id, String code, String nom, Integer capacite, String batiment) {
        this.id=id; this.code=code; this.nom=nom; this.capacite=capacite; this.batiment=batiment;
    }
    public UUID getId(){return id;} public String getCode(){return code;} public String getNom(){return nom;}
    public Integer getCapacite(){return capacite;} public String getBatiment(){return batiment;}
    public void update(String code,String nom,Integer capacite,String batiment){ this.code=code; this.nom=nom; this.capacite=capacite; this.batiment=batiment; }
}
