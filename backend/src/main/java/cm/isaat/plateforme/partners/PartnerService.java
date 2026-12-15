package cm.isaat.plateforme.partners;

import cm.isaat.plateforme.audit.AuditService;
import cm.isaat.plateforme.common.BadRequestException;
import cm.isaat.plateforme.common.ResourceNotFoundException;
import cm.isaat.plateforme.domain.*;
import cm.isaat.plateforme.mail.MailService;
import cm.isaat.plateforme.security.AppRole;
import cm.isaat.plateforme.security.UserAccount;
import cm.isaat.plateforme.security.UserAccountRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class PartnerService {
    private final UserAccountRepository users;
    private final PasswordEncoder passwordEncoder;
    private final MailService mails;
    private final CompteTokenRepository tokens;
    private final DemandeAlumniRepository demandes;
    private final ProfilAlumniRepository profils;
    private final EntrepriseRepository entreprises;
    private final OffreRepository offres;
    private final OffreHistoriqueRepository histories;
    private final PartenariatRepository partenariats;
    private final AncienEtudiantRepository anciens;
    private final FiliereRepository filieres;
    private final AuditService audit;
    private final String frontendBaseUrl;

    public PartnerService(UserAccountRepository users, PasswordEncoder passwordEncoder, MailService mails,
                          CompteTokenRepository tokens, DemandeAlumniRepository demandes, ProfilAlumniRepository profils,
                          EntrepriseRepository entreprises, OffreRepository offres, OffreHistoriqueRepository histories,
                          PartenariatRepository partenariats, AncienEtudiantRepository anciens, FiliereRepository filieres,
                          AuditService audit, @Value("${app.frontend-base-url:http://localhost:3000}") String frontendBaseUrl) {
        this.users=users; this.passwordEncoder=passwordEncoder; this.mails=mails; this.tokens=tokens;
        this.demandes=demandes; this.profils=profils; this.entreprises=entreprises; this.offres=offres;
        this.histories=histories; this.partenariats=partenariats; this.anciens=anciens; this.filieres=filieres;
        this.audit=audit; this.frontendBaseUrl=frontendBaseUrl;
    }

    @Transactional
    public void submitRequest(PartnerDtos.AlumniRequestInput request) {
        DemandeAlumni demande = new DemandeAlumni(UUID.randomUUID(), request.nom().trim(), request.prenom().trim(),
                request.filiereId(), request.anneeSortie(), request.email().trim(), blankToNull(request.telephone()), null);
        UUID matched = matchAncien(demande);
        demande = new DemandeAlumni(demande.getId(), demande.getNom(), demande.getPrenom(), demande.getFiliereId(),
                demande.getAnneeSortie(), demande.getEmail(), demande.getTelephone(), matched);
        demandes.save(demande);
        audit.record("public", "PUBLIC", "DEMANDE_ALUMNI", "DEMANDE", demande.getId().toString(), "SUCCESS", demande.getEmail(), null);
    }

    @Transactional
    public void activate(PartnerDtos.ActivationInput request) {
        CompteToken token = consume(request.token(), CompteToken.Type.ACTIVATION);
        UserAccount account = users.findByUsername(token.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("Compte introuvable"));
        account.changePassword(passwordEncoder.encode(request.newPassword()));
        users.save(account);
        audit.record(account.getUsername(), "PUBLIC", "ACTIVATION_COMPTE", "COMPTE", account.getId().toString(), "SUCCESS", null, null);
    }

    @Transactional
    public void forgotPassword(PartnerDtos.ForgotInput request) {
        users.findByUsername(request.email().trim()).ifPresent(account -> {
            if (account.getRole() == AppRole.ALUMNI || account.getRole() == AppRole.ENTREPRISE) {
                issueToken(account, CompteToken.Type.RESET, "Réinitialisation du mot de passe ISAAT",
                        "/mot-de-passe-reset?token=");
            }
        });
    }

    @Transactional
    public void resetPassword(PartnerDtos.ActivationInput request) {
        CompteToken token = consume(request.token(), CompteToken.Type.RESET);
        UserAccount account = users.findByUsername(token.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("Compte introuvable"));
        account.changePassword(passwordEncoder.encode(request.newPassword()));
        users.save(account);
        audit.record(account.getUsername(), "PUBLIC", "MOT_DE_PASSE_RESET", "COMPTE", account.getId().toString(), "SUCCESS", null, null);
    }

    public PartnerDtos.ProfileDto myProfile(String username) {
        return toProfile(requireProfile(username));
    }

    @Transactional
    public PartnerDtos.ProfileDto updateProfile(String username, PartnerDtos.ProfileInput request) {
        ProfilAlumni profile = requireProfile(username);
        profile.update(blankToNull(request.profession()), blankToNull(request.entreprise()), blankToNull(request.telephone()));
        profile.setVisibility(request.visibleAnnuaire(), request.emailVisible(), request.telephoneVisible());
        audit.record(username, "ALUMNI", "PROFIL_ALUMNI_MAJ", "PROFIL", profile.getId().toString(), "SUCCESS", null, null);
        return toProfile(profile);
    }

    public List<PartnerDtos.DirectoryEntryDto> directory() {
        return profils.findByVisibleAnnuaireTrueOrderByPromotionDesc().stream().map(this::toDirectory).toList();
    }

    public List<PartnerDtos.OfferDto> visibleOffers() {
        return offres.findByStatutOrderByDateLimiteAsc(Offre.Statut.VALIDEE).stream()
                .map(this::toOffer).toList();
    }

    public List<PartnerDtos.OfferDto> myOffers(String username) {
        UserAccount account = requireUser(username);
        return offres.findByAuteurIdAndAuteurType(authorId(account), authorType(account)).stream()
                .sorted(Comparator.comparing((Offre o) -> o.getCreeLe()).reversed())
                .map(this::toOffer).toList();
    }

    @Transactional
    public PartnerDtos.OfferDto createOffer(String username, PartnerDtos.OfferInput request) {
        UserAccount account = requireUser(username);
        validateOfferInput(request);
        Entreprise company = account.getRole() == AppRole.ENTREPRISE ? requireCompany(username) : null;
        Offre offer = new Offre(UUID.randomUUID(), request.titre().trim(), parse(Offre.Type.class, request.type(), "type d'offre"),
                blankToNull(request.description()), blankToNull(request.lieu()), request.dateLimite(),
                request.contactNom().trim(), request.contactEmail().trim(), blankToNull(request.contactTelephone()),
                authorType(account), authorId(account), company);
        offres.save(offer);
        recordHistory(offer, "CREATION", "Première version soumise à modération", username);
        audit.record(username, account.getRole().name(), "OFFRE_CREATION", "OFFRE", offer.getId().toString(), "SUCCESS", offer.getTitre(), null);
        return toOffer(offer);
    }

    @Transactional
    public PartnerDtos.OfferDto updateOffer(String username, UUID id, PartnerDtos.OfferInput request) {
        UserAccount account = requireUser(username);
        Offre offer = requireOffer(id);
        requireOwnership(account, offer);
        if (offer.getStatut() != Offre.Statut.VALIDEE && offer.getStatut() != Offre.Statut.EN_ATTENTE) {
            throw new BadRequestException("Cette offre ne peut plus être modifiée");
        }
        validateOfferInput(request);
        offer.update(request.titre().trim(), parse(Offre.Type.class, request.type(), "type d'offre"),
                blankToNull(request.description()), blankToNull(request.lieu()), request.dateLimite(),
                request.contactNom().trim(), request.contactEmail().trim(), blankToNull(request.contactTelephone()));
        recordHistory(offer, "MODIFICATION", "Offre modifiée par l'auteur", username);
        return toOffer(offer);
    }

    @Transactional
    public void closeOffer(String username, UUID id) {
        UserAccount account = requireUser(username);
        Offre offer = requireOffer(id);
        requireOwnership(account, offer);
        if (offer.getStatut() != Offre.Statut.VALIDEE) throw new BadRequestException("Seule une offre validée peut être clôturée");
        offer.close();
        recordHistory(offer, "CLOTURE", "Offre clôturée par l'auteur", username);
    }

    public List<PartnerDtos.PartnershipDto> myPartnerships(String username) {
        UserAccount account = requireUser(username);
        return partenariats.findByAuteurIdAndAuteurType(authorId(account), partnershipAuthorType(account)).stream()
                .sorted(Comparator.comparing(Partenariat::getCreeLe).reversed())
                .map(this::toPartnership).toList();
    }

    @Transactional
    public PartnerDtos.PartnershipDto createPartnership(String username, PartnerDtos.PartnershipInput request) {
        UserAccount account = requireUser(username);
        Partenariat partnership = new Partenariat(UUID.randomUUID(), partnershipAuthorType(account), authorId(account),
                request.objet().trim(), blankToNull(request.description()), blankToNull(request.typeCollaboration()), request.contact().trim());
        partenariats.save(partnership);
        audit.record(username, account.getRole().name(), "PARTENARIAT_CREATION", "PARTENARIAT", partnership.getId().toString(), "SUCCESS", null, null);
        return toPartnership(partnership);
    }

    public List<PartnerDtos.AlumniRequestDto> pendingRequests() {
        return demandes.findByStatutOrderByCreeLeDesc(DemandeAlumni.Statut.EN_ATTENTE).stream().map(this::toRequest).toList();
    }

    @Transactional
    public PartnerDtos.AlumniRequestDto validateRequest(String admin, UUID id) {
        DemandeAlumni demande = demandes.findById(id).orElseThrow(() -> new ResourceNotFoundException("Demande introuvable"));
        if (demande.getAncienEtudiantId() == null) throw new BadRequestException("Aucun ancien étudiant ne correspond à cette demande");
        if (users.findByUsername(demande.getEmail()).isPresent()) throw new BadRequestException("Un compte existe déjà avec cet email");
        UserAccount account = new UserAccount(UUID.randomUUID(), demande.getEmail(),
                passwordEncoder.encode(UUID.randomUUID().toString()), AppRole.ALUMNI, true, true);
        users.save(account);
        Filiere filiere = demande.getFiliereId() == null ? null : filieres.findById(demande.getFiliereId()).orElse(null);
        ProfilAlumni profile = new ProfilAlumni(UUID.randomUUID(), account, demande.getAncienEtudiantId(), demande.getAnneeSortie(), filiere);
        profils.save(profile);
        demande.validate(demande.getAncienEtudiantId());
        issueToken(account, CompteToken.Type.ACTIVATION, "Activation de votre compte alumni ISAAT", "/activation?token=");
        audit.record(admin, "ADMINISTRATION", "DEMANDE_ALUMNI_VALIDEE", "DEMANDE", id.toString(), "SUCCESS", demande.getEmail(), null);
        return toRequest(demande);
    }

    @Transactional
    public void refuseRequest(String admin, UUID id, PartnerDtos.MotifInput request) {
        DemandeAlumni demande = demandes.findById(id).orElseThrow(() -> new ResourceNotFoundException("Demande introuvable"));
        demande.refuse(blankToNull(request.motif()));
        audit.record(admin, "ADMINISTRATION", "DEMANDE_ALUMNI_REFUSEE", "DEMANDE", id.toString(), "SUCCESS", request.motif(), null);
    }

    public List<PartnerDtos.CompanyDto> companies() {
        return entreprises.findAll().stream().map(this::toCompany).toList();
    }

    @Transactional
    public PartnerDtos.CompanyDto createCompany(String admin, PartnerDtos.CompanyInput request) {
        if (entreprises.findByRaisonSocialeIgnoreCase(request.raisonSociale().trim()).isPresent()) {
            throw new BadRequestException("Cette entreprise existe déjà");
        }
        if (users.findByUsername(request.contactEmail().trim()).isPresent()) {
            throw new BadRequestException("Un compte existe déjà avec cet email");
        }
        UserAccount account = new UserAccount(UUID.randomUUID(), request.contactEmail().trim(),
                passwordEncoder.encode(UUID.randomUUID().toString()), AppRole.ENTREPRISE, true, true);
        users.save(account);
        Entreprise company = new Entreprise(UUID.randomUUID(), request.raisonSociale().trim(), blankToNull(request.secteur()),
                blankToNull(request.ville()), request.contactNom().trim(), request.contactEmail().trim(), account);
        entreprises.save(company);
        issueToken(account, CompteToken.Type.ACTIVATION, "Activation de votre compte entreprise ISAAT", "/activation?token=");
        audit.record(admin, "ADMINISTRATION", "ENTREPRISE_CREATION", "ENTREPRISE", company.getId().toString(), "SUCCESS", request.raisonSociale(), null);
        return toCompany(company);
    }

    @Transactional
    public PartnerDtos.CompanyDto updateCompany(String admin, UUID id, PartnerDtos.CompanyInput request) {
        Entreprise company = entreprises.findById(id).orElseThrow(() -> new ResourceNotFoundException("Entreprise introuvable"));
        company.update(request.raisonSociale().trim(), blankToNull(request.secteur()), blankToNull(request.ville()),
                request.contactNom().trim(), request.contactEmail().trim());
        audit.record(admin, "ADMINISTRATION", "ENTREPRISE_MAJ", "ENTREPRISE", id.toString(), "SUCCESS", null, null);
        return toCompany(company);
    }

    @Transactional
    public void suspendCompany(String admin, UUID id, PartnerDtos.MotifInput request) {
        Entreprise company = entreprises.findById(id).orElseThrow(() -> new ResourceNotFoundException("Entreprise introuvable"));
        company.suspend(blankToNull(request.motif()));
        if (company.getUserAccount() != null) company.getUserAccount().suspend(request.motif());
        audit.record(admin, "ADMINISTRATION", "ENTREPRISE_SUSPENSION", "ENTREPRISE", id.toString(), "SUCCESS", request.motif(), null);
    }

    @Transactional
    public void reactivateCompany(String admin, UUID id) {
        Entreprise company = entreprises.findById(id).orElseThrow(() -> new ResourceNotFoundException("Entreprise introuvable"));
        company.reactivate();
        if (company.getUserAccount() != null) company.getUserAccount().reactivate();
        audit.record(admin, "ADMINISTRATION", "ENTREPRISE_REACTIVATION", "ENTREPRISE", id.toString(), "SUCCESS", null, null);
    }

    @Transactional
    public void suspendAlumni(String admin, PartnerDtos.UsernameInput request) {
        UserAccount account = users.findByUsername(request.username())
                .orElseThrow(() -> new ResourceNotFoundException("Compte alumni introuvable"));
        if (account.getRole() != AppRole.ALUMNI) throw new BadRequestException("Le compte n'est pas un compte alumni");
        account.suspend(request.motif());
        audit.record(admin, "ADMINISTRATION", "ALUMNI_SUSPENSION", "COMPTE", account.getId().toString(), "SUCCESS", request.motif(), null);
    }

    @Transactional
    public void reactivateAlumni(String admin, String username) {
        UserAccount account = users.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Compte alumni introuvable"));
        if (account.getRole() != AppRole.ALUMNI) throw new BadRequestException("Le compte n'est pas un compte alumni");
        account.reactivate();
        audit.record(admin, "ADMINISTRATION", "ALUMNI_REACTIVATION", "COMPTE", account.getId().toString(), "SUCCESS", null, null);
    }

    public PartnerDtos.CompanyDto myCompany(String username) {
        return toCompany(requireCompany(username));
    }

    public List<PartnerDtos.OfferDto> pendingOffers() {
        return offres.findByStatutOrderByDateLimiteAsc(Offre.Statut.EN_ATTENTE).stream().map(this::toOffer).toList();
    }

    @Transactional
    public void validateOffer(String admin, UUID id) {
        Offre offer = requireOffer(id);
        offer.validate();
        recordHistory(offer, "VALIDATION", "Première offre validée", admin);
        audit.record(admin, "ADMINISTRATION", "OFFRE_VALIDATION", "OFFRE", id.toString(), "SUCCESS", null, null);
    }

    @Transactional
    public void refuseOffer(String admin, UUID id) {
        Offre offer = requireOffer(id);
        offer.refuse();
        recordHistory(offer, "REFUS", "Offre refusée", admin);
        audit.record(admin, "ADMINISTRATION", "OFFRE_REFUS", "OFFRE", id.toString(), "SUCCESS", null, null);
    }

    @Transactional
    public void withdrawOffer(String admin, UUID id, PartnerDtos.MotifInput request) {
        Offre offer = requireOffer(id);
        offer.withdraw(blankToNull(request.motif()));
        recordHistory(offer, "RETRAIT", request.motif(), admin);
        audit.record(admin, "ADMINISTRATION", "OFFRE_RETRAIT", "OFFRE", id.toString(), "SUCCESS", request.motif(), null);
    }

    public List<PartnerDtos.HistoryDto> offerHistory(UUID id) {
        return histories.findByOffreIdOrderByDateActionDesc(id).stream()
                .map(h -> new PartnerDtos.HistoryDto(h.getId(), h.getAction(), h.getDetail(), h.getAuteurUsername(), h.getDateAction().toString()))
                .toList();
    }

    public List<PartnerDtos.PartnershipDto> partnerships() {
        return partenariats.findAll().stream()
                .sorted(Comparator.comparing(Partenariat::getCreeLe).reversed())
                .map(this::toPartnership).toList();
    }

    @Transactional
    public PartnerDtos.PartnershipDto updatePartnership(String admin, UUID id, PartnerDtos.PartnershipStatusInput request) {
        Partenariat p = partenariats.findById(id).orElseThrow(() -> new ResourceNotFoundException("Partenariat introuvable"));
        p.updateStatut(parse(Partenariat.Statut.class, request.statut(), "statut de partenariat"), blankToNull(request.noteInterne()));
        audit.record(admin, "ADMINISTRATION", "PARTENARIAT_STATUT", "PARTENARIAT", id.toString(), "SUCCESS", request.statut(), null);
        return toPartnership(p);
    }

    private void validateOfferInput(PartnerDtos.OfferInput request) {
        if (request.contactEmail() == null || request.contactEmail().isBlank() || request.contactTelephone() == null || request.contactTelephone().isBlank()) {
            throw new BadRequestException("Au moins un moyen de contact est requis");
        }
    }

    private void requireOwnership(UserAccount account, Offre offer) {
        if (authorType(account) != offer.getAuteurType() || !authorId(account).equals(offer.getAuteurId())) {
            throw new BadRequestException("Vous n'êtes pas l'auteur de cette offre");
        }
    }

    private Partenariat.AuteurType partnershipAuthorType(UserAccount account) {
        if (account.getRole() == AppRole.ALUMNI) return Partenariat.AuteurType.ALUMNI;
        if (account.getRole() == AppRole.ENTREPRISE) return Partenariat.AuteurType.ENTREPRISE;
        throw new BadRequestException("Rôle non autorisé à créer des partenariats");
    }

    private Offre.AuteurType authorType(UserAccount account) {
        if (account.getRole() == AppRole.ALUMNI) return Offre.AuteurType.ALUMNI;
        if (account.getRole() == AppRole.ENTREPRISE) return Offre.AuteurType.ENTREPRISE;
        throw new BadRequestException("Rôle non autorisé à déposer des offres");
    }

    private UUID authorId(UserAccount account) {
        if (account.getRole() == AppRole.ALUMNI) return requireProfile(account.getUsername()).getId();
        if (account.getRole() == AppRole.ENTREPRISE) return requireCompany(account.getUsername()).getId();
        throw new BadRequestException("Rôle non autorisé à déposer des offres");
    }

    private UserAccount requireUser(String username) {
        return users.findByUsername(username).orElseThrow(() -> new ResourceNotFoundException("Compte introuvable"));
    }

    private ProfilAlumni requireProfile(String username) {
        return profils.findByUserAccountUsername(username).orElseThrow(() -> new ResourceNotFoundException("Profil alumni introuvable"));
    }

    private Entreprise requireCompany(String username) {
        return entreprises.findByUserAccountUsername(username).orElseThrow(() -> new ResourceNotFoundException("Entreprise introuvable"));
    }

    private Offre requireOffer(UUID id) {
        return offres.findById(id).orElseThrow(() -> new ResourceNotFoundException("Offre introuvable"));
    }

    private UUID matchAncien(DemandeAlumni demande) {
        return anciens.findAll().stream()
                .filter(a -> a.getNom().equalsIgnoreCase(demande.getNom()) && a.getPrenom().equalsIgnoreCase(demande.getPrenom()))
                .filter(a -> demande.getFiliereId() == null || (a.getFiliere() != null && a.getFiliere().getId().equals(demande.getFiliereId())))
                .filter(a -> demande.getAnneeSortie() == null || demande.getAnneeSortie().equals(a.getAnneeSortie()))
                .map(AncienEtudiant::getId)
                .findFirst().orElse(null);
    }

    private void issueToken(UserAccount account, CompteToken.Type type, String subject, String path) {
        String raw = UUID.randomUUID().toString().replace("-", "") + UUID.randomUUID().toString().replace("-", "");
        tokens.save(new CompteToken(UUID.randomUUID(), account.getUsername(), hash(raw), type,
                Instant.now().plus(type == CompteToken.Type.ACTIVATION ? 48 : 24, ChronoUnit.HOURS)));
        String base = frontendBaseUrl.endsWith("/") ? frontendBaseUrl.substring(0, frontendBaseUrl.length() - 1) : frontendBaseUrl;
        mails.sendPlainText(account.getUsername(), subject,
                "Bonjour,\n\nUtilisez ce lien pour continuer : " + base + path + raw + "\n\nCe lien est à usage unique et expire rapidement.\n\nISAAT");
    }

    private CompteToken consume(String raw, CompteToken.Type type) {
        CompteToken token = tokens.findByTokenHash(hash(raw)).orElseThrow(() -> new BadRequestException("Lien invalide"));
        if (!token.isUsable(type, Instant.now())) throw new BadRequestException("Lien expiré ou déjà utilisé");
        token.markUsed(Instant.now());
        return token;
    }

    private void recordHistory(Offre offer, String action, String detail, String username) {
        histories.save(new OffreHistorique(UUID.randomUUID(), offer.getId(), action, detail, username));
    }

    private PartnerDtos.AlumniRequestDto toRequest(DemandeAlumni d) {
        return new PartnerDtos.AlumniRequestDto(d.getId(), d.getNom(), d.getPrenom(), d.getFiliereId(), d.getAnneeSortie(),
                d.getEmail(), d.getTelephone(), d.getAncienEtudiantId(), d.getStatut().name(), d.getMotifRefus());
    }

    private PartnerDtos.ProfileDto toProfile(ProfilAlumni p) {
        String[] identity = identity(p.getAncienEtudiantId());
        return new PartnerDtos.ProfileDto(p.getId(), findMatricule(p.getAncienEtudiantId()),
                identity[0], identity[1], p.getPromotion(),
                p.getFiliere() == null ? null : p.getFiliere().getNom(), p.getProfession(), p.getEntreprise(), p.getTelephone(),
                p.isVisibleAnnuaire(), p.isEmailVisible(), p.isTelephoneVisible());
    }

    private PartnerDtos.DirectoryEntryDto toDirectory(ProfilAlumni p) {
        String[] identity = identity(p.getAncienEtudiantId());
        String email = p.isEmailVisible() ? p.getUserAccount().getUsername() : null;
        String telephone = p.isTelephoneVisible() ? p.getTelephone() : null;
        return new PartnerDtos.DirectoryEntryDto(p.getId(), identity[0], identity[1], p.getPromotion(),
                p.getFiliere() == null ? null : p.getFiliere().getNom(), p.getProfession(), p.getEntreprise(), email, telephone);
    }

    private PartnerDtos.CompanyDto toCompany(Entreprise c) {
        return new PartnerDtos.CompanyDto(c.getId(), c.getRaisonSociale(), c.getSecteur(), c.getVille(), c.getContactNom(),
                c.getContactEmail(), c.getStatut().name(), c.getMotifSuspension(),
                c.getUserAccount() == null ? null : c.getUserAccount().getUsername());
    }

    private PartnerDtos.OfferDto toOffer(Offre o) {
        String author = o.getAuteurType() == Offre.AuteurType.ENTREPRISE
                ? entreprises.findById(o.getAuteurId()).map(Entreprise::getRaisonSociale).orElse("Entreprise")
                : profils.findById(o.getAuteurId()).map(p -> p.getUserAccount().getUsername()).orElse("Alumni");
        return new PartnerDtos.OfferDto(o.getId(), o.getTitre(), o.getType().name(), o.getDescription(), o.getLieu(),
                o.getDateLimite(), o.getContactNom(), o.getContactEmail(), o.getContactTelephone(), o.getStatut().name(),
                o.getEntreprise() == null ? null : o.getEntreprise().getRaisonSociale(), author, o.getMotifRetrait());
    }

    private PartnerDtos.PartnershipDto toPartnership(Partenariat p) {
        String author = p.getAuteurType() == Partenariat.AuteurType.ENTREPRISE
                ? entreprises.findById(p.getAuteurId()).map(Entreprise::getRaisonSociale).orElse("Entreprise")
                : profils.findById(p.getAuteurId()).map(x -> x.getUserAccount().getUsername()).orElse("Alumni");
        return new PartnerDtos.PartnershipDto(p.getId(), p.getObjet(), p.getDescription(), p.getTypeCollaboration(),
                p.getContact(), p.getStatut().name(), p.getNoteInterne(), author, p.getAuteurType().name());
    }

    private String findMatricule(UUID ancienId) {
        return ancienId == null ? null : anciens.findById(ancienId).map(AncienEtudiant::getMatricule).orElse(null);
    }

    private String[] identity(UUID ancienId) {
        if (ancienId == null) return new String[]{"", ""};
        return anciens.findById(ancienId)
                .map(a -> new String[]{a.getNom(), a.getPrenom()})
                .orElse(new String[]{"", ""});
    }

    private <T extends Enum<T>> T parse(Class<T> type, String value, String label) {
        try {
            return Enum.valueOf(type, value.trim().toUpperCase(Locale.ROOT));
        } catch (RuntimeException exception) {
            throw new BadRequestException(label + " invalide");
        }
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private String hash(String raw) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256").digest(raw.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder();
            for (byte b : digest) sb.append(String.format("%02x", b));
            return sb.toString();
        } catch (NoSuchAlgorithmException exception) {
            throw new IllegalStateException("SHA-256 indisponible", exception);
        }
    }
}
