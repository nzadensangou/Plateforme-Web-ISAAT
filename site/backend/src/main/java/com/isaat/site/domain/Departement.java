package com.isaat.site.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "departement")
public class Departement {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String nom;
    @Column(columnDefinition = "text")
    public String description;
}
