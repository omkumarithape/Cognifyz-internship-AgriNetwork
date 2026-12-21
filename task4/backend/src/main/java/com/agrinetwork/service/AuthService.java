package com.agrinetwork.service;

import com.agrinetwork.dto.AuthResponse;
import com.agrinetwork.dto.LoginRequest;
import com.agrinetwork.dto.RegisterRequest;
import com.agrinetwork.dto.UserResponse;
import com.agrinetwork.exception.AuthenticationFailedException;
import com.agrinetwork.exception.ConflictException;
import com.agrinetwork.model.Role;
import com.agrinetwork.model.User;
import com.agrinetwork.repository.UserRepository;
import com.agrinetwork.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String email = request.email().trim().toLowerCase();

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ConflictException("An account with this email already exists.");
        }

        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(email);
        user.setMobile(request.mobile());
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(Role.valueOf(request.role()));
        user.setDistrict(request.district());
        user.setBusinessName(blankToNull(request.businessName()));
        user.setGstNumber(blankToNull(request.gstNumber()));
        user.setCropsGrown(blankToNull(request.cropsGrown()));

        User saved = userRepository.save(user);
        return new AuthResponse(jwtService.generate(saved), UserResponse.from(saved));
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmailIgnoreCase(request.email().trim())
                .filter(candidate -> passwordEncoder.matches(request.password(), candidate.getPasswordHash()))
                .orElseThrow(() -> new AuthenticationFailedException("Invalid email or password."));

        return new AuthResponse(jwtService.generate(user), UserResponse.from(user));
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
