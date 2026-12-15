package cm.isaat.plateforme.security;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.authorization.AuthorizationDecision;
import org.springframework.security.authorization.AuthorizationManager;
import org.springframework.security.web.access.intercept.RequestAuthorizationContext;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.Set;

@Configuration
@EnableMethodSecurity
public class SecurityConfiguration {
    @Bean
    SecretKey jwtSecretKey(@Value("${security.jwt.secret}") String encodedSecret) {
        byte[] key = Base64.getDecoder().decode(encodedSecret);
        if (key.length < 32) {
            throw new IllegalStateException("security.jwt.secret must decode to at least 32 bytes");
        }
        return new SecretKeySpec(key, "HmacSHA256");
    }

    @Bean
    JwtEncoder jwtEncoder(SecretKey jwtSecretKey) {
        return new NimbusJwtEncoder(new ImmutableSecret<>(jwtSecretKey));
    }

    @Bean
    JwtDecoder jwtDecoder(SecretKey jwtSecretKey) {
        return NimbusJwtDecoder.withSecretKey(jwtSecretKey)
                .macAlgorithm(MacAlgorithm.HS256)
                .build();
    }

    private static AuthorizationManager<RequestAuthorizationContext> rolesAndPasswordChanged(Set<String> roles) {
        return (authentication, context) -> {
            var user = authentication.get();
            boolean changed = user.getAuthorities().stream()
                    .noneMatch(authority -> authority.getAuthority().equals("MUST_CHANGE_PASSWORD"));
            boolean hasRole = roles.stream().anyMatch(role ->
                    user.getAuthorities().stream()
                            .anyMatch(authority -> authority.getAuthority().equals("ROLE_" + role)));
            return new AuthorizationDecision(user.isAuthenticated() && changed && hasRole);
        };
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }

    @Bean
    AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }

    @Bean
    JwtAuthenticationConverter jwtAuthenticationConverter() {
        JwtGrantedAuthoritiesConverter authorities = new JwtGrantedAuthoritiesConverter();
        authorities.setAuthoritiesClaimName("roles");
        authorities.setAuthorityPrefix("ROLE_");

        JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(jwt -> {
            var base = authorities.convert(jwt);
            List<SimpleGrantedAuthority> granted = new ArrayList<>();
            if (base != null) {
                base.forEach(authority -> granted.add(new SimpleGrantedAuthority(authority.getAuthority())));
            }
            if (Boolean.TRUE.equals(jwt.getClaim("mustChangePassword"))) {
                granted.add(new SimpleGrantedAuthority("MUST_CHANGE_PASSWORD"));
            }
            return new ArrayList<>(granted);
        });
        return converter;
    }

    @Bean
    SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            JwtAuthenticationConverter jwtAuthenticationConverter,
            CorsConfigurationSource corsConfigurationSource,
            DenyAllAccessHandler denyAllAccessHandler
    ) throws Exception {
        return http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(cors -> cors.configurationSource(corsConfigurationSource))
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .exceptionHandling(ex -> ex
                        .authenticationEntryPoint(denyAllAccessHandler)
                        .accessDeniedHandler(denyAllAccessHandler))
                .authorizeHttpRequests(authorize -> authorize
                        .requestMatchers(
                                "/api/v1/auth/login",
                                "/api/v1/auth/refresh",
                                "/actuator/health"
                        ).permitAll()
                        .requestMatchers("/api/v1/public/**").permitAll()
                        .requestMatchers("/api/v1/auth/change-password").authenticated()
                        .requestMatchers("/api/v1/auth/logout").authenticated()
                        .requestMatchers("/api/v1/admin/notes/**", "/api/v1/admin/absences/**",
                                "/api/v1/admin/releves/**", "/api/v1/admin/seances/**")
                        .access(rolesAndPasswordChanged(Set.of("ADMINISTRATION")))
                        .requestMatchers("/api/v1/admin/partners/**")
                        .access(rolesAndPasswordChanged(Set.of("ADMINISTRATION")))
                        .requestMatchers("/api/v1/admin/audit/notes/**")
                        .access(rolesAndPasswordChanged(Set.of("ADMINISTRATION", "ADMIN_SYS")))
                        .requestMatchers("/api/v1/admin/**")
                        .access(rolesAndPasswordChanged(Set.of("ADMINISTRATION", "ADMIN_SYS")))
                        .requestMatchers("/api/v1/system/audit/**")
                        .access(rolesAndPasswordChanged(Set.of("ADMIN_SYS")))
                        .requestMatchers("/api/v1/system/**")
                        .access(rolesAndPasswordChanged(Set.of("ADMIN_SYS")))
                        .requestMatchers("/api/v1/teacher/**")
                        .access(rolesAndPasswordChanged(Set.of("ENSEIGNANT")))
                        .requestMatchers("/api/v1/student/**")
                        .access(rolesAndPasswordChanged(Set.of("ETUDIANT")))
                        .requestMatchers("/api/v1/alumni/**")
                        .access(rolesAndPasswordChanged(Set.of("ALUMNI")))
                        .requestMatchers("/api/v1/company/**")
                        .access(rolesAndPasswordChanged(Set.of("ENTREPRISE")))
                        .requestMatchers("/api/v1/partnerships/**")
                        .access(rolesAndPasswordChanged(Set.of("ALUMNI", "ENTREPRISE", "ADMINISTRATION")))
                        .requestMatchers("/api/v1/offers/**")
                        .access(rolesAndPasswordChanged(Set.of(
                                "ETUDIANT", "ADMINISTRATION", "ALUMNI", "ENTREPRISE"
                        )))
                        .anyRequest().denyAll())
                .oauth2ResourceServer(resourceServer -> resourceServer
                        .jwt(jwt -> jwt.jwtAuthenticationConverter(jwtAuthenticationConverter)))
                .build();
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource(
            @Value("${app.cors.allowed-origin}") String allowedOrigin
    ) {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of(allowedOrigin));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        configuration.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", configuration);
        return source;
    }
}
