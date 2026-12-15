package com.isaat.site.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "etudiant")
@PrimaryKeyJoinColumn(name = "id")
public class Etudiant extends Utilisateur {
    public String matricule;
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "formation_id")
    public Formation formation;

    @Override public String role() { return "ETUDIANT"; }
}
