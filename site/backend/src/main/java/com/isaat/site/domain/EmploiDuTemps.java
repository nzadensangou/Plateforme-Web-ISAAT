package com.isaat.site.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "emploi_du_temps")
public class EmploiDuTemps {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @OneToOne(optional = false, fetch = FetchType.EAGER)
    @JoinColumn(name = "formation_id", unique = true)
    public Formation formation;
    @Column(name = "fichier_pdf")
    public String fichierPdf;
    @Column(name = "date_mise_a_jour")
    public LocalDateTime dateMiseAJour;
}
