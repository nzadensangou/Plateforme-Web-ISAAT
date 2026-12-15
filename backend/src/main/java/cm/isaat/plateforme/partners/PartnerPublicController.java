package cm.isaat.plateforme.partners;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/public/partners")
public class PartnerPublicController {
    private final PartnerService service;

    public PartnerPublicController(PartnerService service) { this.service = service; }

    @PostMapping("/alumni-request")
    @ResponseStatus(HttpStatus.CREATED)
    public void request(@Valid @RequestBody PartnerDtos.AlumniRequestInput request) { service.submitRequest(request); }

    @PostMapping("/activate")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void activate(@Valid @RequestBody PartnerDtos.ActivationInput request) { service.activate(request); }

    @PostMapping("/forgot-password")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void forgot(@Valid @RequestBody PartnerDtos.ForgotInput request) { service.forgotPassword(request); }

    @PostMapping("/reset-password")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void reset(@Valid @RequestBody PartnerDtos.ActivationInput request) { service.resetPassword(request); }
}
