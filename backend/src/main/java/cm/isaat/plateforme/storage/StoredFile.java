package cm.isaat.plateforme.storage;

import java.nio.file.Path;

public record StoredFile(String originalName, String storedName, String contentType, long size, Path path) {
}
