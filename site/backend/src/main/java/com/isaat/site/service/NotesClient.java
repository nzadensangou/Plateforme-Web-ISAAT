package com.isaat.site.service;

import com.isaat.site.Proprietes;
import java.time.Duration;
import java.util.List;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;

/** Lecture seule des notes dans le système externe. Aucune note n'est conservée par le site. */
@Service
public class NotesClient {
    public record Note(String matiere, String type, double valeur) {}

    public static class MatriculeInconnu extends RuntimeException {}
    public static class Indisponible extends RuntimeException {
        public Indisponible(Throwable cause) { super(cause); }
    }

    private final RestClient http;

    public NotesClient(Proprietes p) {
        var f = new SimpleClientHttpRequestFactory();
        f.setConnectTimeout(Duration.ofMillis(p.notes().delaiMs()));
        f.setReadTimeout(Duration.ofMillis(p.notes().delaiMs()));
        this.http = RestClient.builder().baseUrl(p.notes().url()).requestFactory(f).build();
    }

    public List<Note> notesDe(String matricule) {
        try {
            Note[] notes = http.get().uri("/notes?matricule={m}", matricule).retrieve().body(Note[].class);
            return notes == null ? List.of() : List.of(notes);
        } catch (HttpClientErrorException e) {
            if (e.getStatusCode().isSameCodeAs(HttpStatusCode.valueOf(404))) throw new MatriculeInconnu();
            throw new Indisponible(e);
        } catch (RuntimeException e) {
            throw new Indisponible(e);
        }
    }
}
