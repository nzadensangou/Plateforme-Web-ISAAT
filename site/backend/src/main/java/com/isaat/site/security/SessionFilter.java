package com.isaat.site.security;

import com.isaat.site.repo.Depots.UtilisateurRepo;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Lit le cookie de session et authentifie la requête. Le compte est relu en base à chaque
 * requête : un compte désactivé perd son accès immédiatement.
 */
@Component
public class SessionFilter extends OncePerRequestFilter {
    private final JwtService jwt;
    private final UtilisateurRepo utilisateurs;

    public SessionFilter(JwtService jwt, UtilisateurRepo utilisateurs) {
        this.jwt = jwt;
        this.utilisateurs = utilisateurs;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        Cookie[] cookies = req.getCookies();
        if (cookies != null) {
            for (Cookie c : cookies) {
                if (JwtService.COOKIE.equals(c.getName()) && !c.getValue().isBlank()) {
                    jwt.idUtilisateur(c.getValue())
                            .flatMap(utilisateurs::findById)
                            .filter(u -> u.actif)
                            .ifPresent(u -> SecurityContextHolder.getContext().setAuthentication(
                                    new UsernamePasswordAuthenticationToken(
                                            u.id, null, List.of(new SimpleGrantedAuthority("ROLE_" + u.role())))));
                }
            }
        }
        chain.doFilter(req, res);
    }
}
