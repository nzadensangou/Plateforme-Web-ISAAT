package com.isaat.site.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "publication")
public class Publication {
    public enum Type { ACTUALITE, COMMUNIQUE, EVENEMENT, OFFRE, INFORMATION }
    public enum Etat { BROUILLON, PUBLIE }

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String titre;
    @Column(columnDefinition = "text")
    public String contenu;
    @Column(name = "date_publication")
    public LocalDateTime datePublication;
    @Enumerated(EnumType.STRING)
    public Type type;
    @Enumerated(EnumType.STRING)
    public Etat etat;
}
