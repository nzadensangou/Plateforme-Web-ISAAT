package com.isaat.site.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    SecurityFilterChain chaine(HttpSecurity http, SessionFilter session) throws Exception {
        http
            // Pas de jeton CSRF : le cookie de session est SameSite=Strict et l'API n'accepte que du JSON.
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .requestMatchers("/api/moi/**").authenticated()
                .anyRequest().permitAll())
            .exceptionHandling(e -> e
                .authenticationEntryPoint((req, res, ex) -> erreur(res, HttpStatus.UNAUTHORIZED, "NON_CONNECTE", "Connexion requise."))
                .accessDeniedHandler((req, res, ex) -> erreur(res, HttpStatus.FORBIDDEN, "INTERDIT", "Accès interdit.")))
            .addFilterBefore(session, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    private static void erreur(jakarta.servlet.http.HttpServletResponse res, HttpStatus s, String code, String msg)
            throws java.io.IOException {
        res.setStatus(s.value());
        res.setContentType(MediaType.APPLICATION_JSON_VALUE);
        res.setCharacterEncoding("UTF-8");
        res.getWriter().write("{\"code\":\"" + code + "\",\"message\":\"" + msg + "\"}");
    }
}
