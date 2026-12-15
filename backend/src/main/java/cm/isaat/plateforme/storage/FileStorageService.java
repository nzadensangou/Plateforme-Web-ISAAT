package cm.isaat.plateforme.storage;

import cm.isaat.plateforme.common.BadRequestException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@Service
public class FileStorageService {
    private static final Set<String> ALLOWED_TYPES = Set.of(
            "application/pdf",
            "image/png",
            "image/jpeg",
            "text/csv",
            "application/vnd.ms-excel"
    );

    private final Path root;
    private final long maxBytes;

    public FileStorageService(
            @Value("${app.storage.root}") String root,
            @Value("${app.storage.max-bytes}") long maxBytes
    ) {
        this.root = Path.of(root).toAbsolutePath().normalize();
        this.maxBytes = maxBytes;
    }

    public StoredFile store(MultipartFile file, String folder) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Fichier manquant");
        }
        if (file.getSize() > maxBytes) {
            throw new BadRequestException("Fichier trop volumineux (max 5 Mo)");
        }
        String contentType = file.getContentType() == null ? "" : file.getContentType().toLowerCase(Locale.ROOT);
        if (!ALLOWED_TYPES.contains(contentType)) {
            throw new BadRequestException("Type de fichier non autorisé");
        }
        String original = sanitize(file.getOriginalFilename());
        String extension = extensionOf(original);
        String storedName = UUID.randomUUID() + extension;
        Path dir = safeResolve(root, folder == null ? "misc" : folder);
        try {
            Files.createDirectories(dir);
            Path target = dir.resolve(storedName).normalize();
            if (!target.startsWith(root)) {
                throw new BadRequestException("Chemin de stockage invalide");
            }
            try (InputStream in = file.getInputStream()) {
                Files.copy(in, target, StandardCopyOption.REPLACE_EXISTING);
            }
            return new StoredFile(original, storedName, contentType, file.getSize(), target);
        } catch (IOException e) {
            throw new BadRequestException("Impossible d'enregistrer le fichier");
        }
    }

    public Path resolve(String folder, String storedName) {
        Path path = safeResolve(safeResolve(root, folder), storedName);
        if (!path.startsWith(root)) {
            throw new BadRequestException("Chemin de fichier invalide");
        }
        return path;
    }

    private static Path safeResolve(Path base, String name) {
        String clean = name == null ? "" : name.replace("\\", "/");
        clean = clean.replaceAll("[^a-zA-Z0-9._/-]", "_");
        if (clean.isBlank() || clean.contains("..")) {
            clean = "file";
        }
        return base.resolve(clean).normalize();
    }

    private static String sanitize(String name) {
        if (name == null || name.isBlank()) return "fichier";
        String base = Path.of(name.replace("\\", "/")).getFileName().toString();
        return base.replaceAll("[^a-zA-Z0-9._-]", "_");
    }

    private static String extensionOf(String name) {
        int dot = name.lastIndexOf('.');
        if (dot < 0 || dot == name.length() - 1) return "";
        String ext = name.substring(dot).toLowerCase(Locale.ROOT);
        return ext.matches("\\.[a-z0-9]{1,8}") ? ext : "";
    }

    public record StoredFile(String originalName, String storedName, String contentType, long size, Path path) {}
}
