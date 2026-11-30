package com.springboot.backend.service;

import com.springboot.backend.dto.*;
import com.springboot.backend.entity.UserEntity;
import com.springboot.backend.enums.Role;
import com.springboot.backend.repository.UserRepository;
import com.springboot.backend.security.JwtService;
import com.springboot.backend.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("An account with this email already exists");
        }

        UserEntity user = UserEntity.builder()
                .username(request.getUsername().trim())
                .email(email)
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .age(request.getAge())
                .location(request.getLocation())
                .language(request.getLanguage())
                // Public registration must never allow a client to assign itself ADMIN.
                .role(Role.USER)
                .build();

        UserEntity saved = userRepository.save(user);
        UserPrincipal principal = new UserPrincipal(saved);
        return toAuthResponse(saved, jwtService.generateToken(principal));
    }

    public AuthResponse login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword()));
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));
        UserDetails principal = new UserPrincipal(user);
        return toAuthResponse(user, jwtService.generateToken(principal));
    }

    private AuthResponse toAuthResponse(UserEntity user, String token) {
        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .userId(user.getUserId())
                .username(user.getUsername())
                .email(user.getEmail())
                .role(user.getRole())
                .build();
    }
}
