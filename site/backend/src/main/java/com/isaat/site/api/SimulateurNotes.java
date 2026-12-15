package com.isaat.site.api;

import com.isaat.site.service.NotesClient.Note;
import java.util.List;
import java.util.Map;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

/**
 * Remplace le système de notes externe pendant l'essai. À désactiver (isaat.notes.simulateur=false)
 * dès que l'URL du vrai système est connue.
 */
@RestController
@RequestMapping("/simulateur-notes")
@ConditionalOnProperty(prefix = "isaat.notes", name = "simulateur", havingValue = "true")
public class SimulateurNotes {
    private static final Map<String, List<Note>> NOTES = Map.of(
            "24A001", List.of(
                    new Note("Algorithmique", "CC", 14.5), new Note("Algorithmique", "SN", 12.0),
                    new Note("Bases de données", "CC", 16.0), new Note("Bases de données", "SN", 13.5),
                    new Note("Réseaux", "CC", 11.0)),
            "24A002", List.of());

    @GetMapping("/notes")
    List<Note> notes(@RequestParam String matricule) {
        List<Note> n = NOTES.get(matricule);
        if (n == null) throw new ApiException(HttpStatus.NOT_FOUND, "MATRICULE_INCONNU", "Matricule inconnu.");
        return n;
    }
}
