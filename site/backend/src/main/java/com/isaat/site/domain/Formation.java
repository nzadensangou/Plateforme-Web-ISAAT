package com.isaat.site.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "formation")
public class Formation {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String nom;
    public String niveau;
    public String duree;
    public String langue;
    @Column(columnDefinition = "text")
    public String programme;
    @Column(name = "conditions_admission", columnDefinition = "text")
    public String conditionsAdmission;
    @Column(name = "frais_scolarite")
    public String fraisScolarite;
    @ManyToOne(optional = false, fetch = FetchType.EAGER)
    @JoinColumn(name = "departement_id")
    public Departement departement;
}
