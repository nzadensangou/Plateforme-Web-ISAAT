package com.isaat.site.service;

import com.isaat.site.Proprietes;
import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import org.springframework.stereotype.Service;

/** Stockage des PDF d'emploi du temps sur le disque. */
@Service
public class Stockage {
    private final Path dossier;

    public Stockage(Proprietes p) {
        this.dossier = Path.of(p.stockage().dossier()).toAbsolutePath().normalize();
        try {
            Files.createDirectories(dossier);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    public void ecrire(String nom, byte[] octets) {
        try {
            Path cible = resoudre(nom);
            Path tmp = Files.createTempFile(dossier, "tmp-", ".pdf");
            Files.write(tmp, octets);
            Files.move(tmp, cible, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    public Path chemin(String nom) {
        return resoudre(nom);
    }

    public void supprimer(String nom) {
        try {
            Files.deleteIfExists(resoudre(nom));
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    private Path resoudre(String nom) {
        Path p = dossier.resolve(nom).normalize();
        if (!p.startsWith(dossier)) throw new IllegalArgumentException("Nom de fichier invalide");
        return p;
    }
}
