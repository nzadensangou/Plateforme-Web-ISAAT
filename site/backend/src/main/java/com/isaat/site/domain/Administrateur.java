package com.isaat.site.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "administrateur")
@PrimaryKeyJoinColumn(name = "id")
public class Administrateur extends Utilisateur {
    public String fonction;

    @Override public String role() { return "ADMIN"; }
}
