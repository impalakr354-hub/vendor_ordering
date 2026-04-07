package com.example.demo.auth;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminBootstrapConfig {

    @Bean
    CommandLineRunner ensureSingleAdmin(
            UserRepository repo,
            PasswordEncoder encoder,
            @Value("${app.admin.username}") String adminUsername,
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.admin.password}") String adminPassword) {
        return args -> {
            String normalizedEmail = adminEmail.trim().toLowerCase();

            User admin = repo.findByEmail(normalizedEmail)
                    .or(() -> repo.findByUsername(adminUsername.trim()))
                    .orElse(null);
            if (admin == null) {
                admin = new User();
            }

            admin.setUsername(adminUsername.trim());
            admin.setEmail(normalizedEmail);
            admin.setRole("ADMIN");
            admin.setPassword(encoder.encode(adminPassword));

            repo.save(admin);
        };
    }
}