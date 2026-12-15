package cm.isaat.plateforme.domain;

import jakarta.persistence.*;

import java.util.UUID;

@Entity
@Table(name = "departement")
public class Departement {
    @Id
    private UUID id;
    @Column(nullable = false, unique = true, length = 30)
    private String code;
    @Column(nullable = false, length = 150)
    private String nom;
    @Column(columnDefinition = "TEXT")
    private String description;

    protected Departement() {}
    public Departement(UUID id, String code, String nom, String description) {
        this.id = id; this.code = code; this.nom = nom; this.description = description;
    }
    public UUID getId() { return id; }
    public String getCode() { return code; }
    public String getNom() { return nom; }
    public String getDescription() { return description; }
    public void update(String code, String nom, String description) { this.code = code; this.nom = nom; this.description = description; }
}
