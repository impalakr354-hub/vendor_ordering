package com.example.demo.auth;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
public class AuthService implements UserDetailsService {

    private final UserRepository repo;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    public AuthService(
            UserRepository repo,
            PasswordEncoder encoder,
            JwtUtil jwtUtil) {
        this.repo = repo;
        this.encoder = encoder;
        this.jwtUtil = jwtUtil;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return repo.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));
    }

    public String register(User user) {
        if (repo.findByUsername(user.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }
        if (user.getEmail() == null || user.getEmail().isBlank()) {
            throw new RuntimeException("Email is required");
        }
        String normalizedEmail = user.getEmail().trim().toLowerCase();
        if (repo.findByEmail(normalizedEmail).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        user.setEmail(normalizedEmail);
        user.setPassword(encoder.encode(user.getPassword()));
        // Prevent privilege escalation from public registration.
        user.setRole("USER");
        return repo.save(user).getUsername();
    }

    public AuthResponse login(String identifier, String password) {
        if (identifier == null || identifier.isBlank()) {
            throw new UsernameNotFoundException("Email or username is required");
        }

        String normalized = identifier.trim().toLowerCase(Locale.ROOT);
        User user = repo.findByEmail(normalized)
                .or(() -> repo.findByUsername(identifier.trim()))
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        if (!encoder.matches(password, user.getPassword())) {
            throw new UsernameNotFoundException("Invalid password");
        }

        String role = user.getRole() == null ? "USER" : user.getRole().trim().toUpperCase(Locale.ROOT);
        String token = jwtUtil.generateToken(user.getUsername());
        return new AuthResponse(token, user.getUsername(), role);
    }
}
