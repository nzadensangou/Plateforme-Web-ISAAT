package cm.isaat.plateforme.partners;

import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/alumni")
public class AlumniController {
    private final PartnerService service;

    public AlumniController(PartnerService service) { this.service = service; }

    @GetMapping("/profile")
    public PartnerDtos.ProfileDto profile(@AuthenticationPrincipal Jwt jwt) { return service.myProfile(jwt.getSubject()); }

    @PutMapping("/profile")
    public PartnerDtos.ProfileDto updateProfile(@AuthenticationPrincipal Jwt jwt,
                                                @Valid @RequestBody PartnerDtos.ProfileInput request) {
        return service.updateProfile(jwt.getSubject(), request);
    }

    @GetMapping("/directory")
    public List<PartnerDtos.DirectoryEntryDto> directory(@AuthenticationPrincipal Jwt jwt) { return service.directory(); }
}
