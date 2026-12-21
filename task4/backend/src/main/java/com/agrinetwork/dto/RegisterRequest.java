package com.agrinetwork.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Full name is required")
        @Size(min = 3, max = 60, message = "Full name must be between 3 and 60 characters")
        String fullName,

        @NotBlank(message = "Email is required")
        @Email(message = "Enter a valid email address")
        @Size(max = 120, message = "Email must be at most 120 characters")
        String email,

        @NotBlank(message = "Mobile number is required")
        @Pattern(regexp = "^[6-9]\\d{9}$", message = "Enter a valid 10-digit Indian mobile number")
        String mobile,

        @NotBlank(message = "Password is required")
        @Pattern(
                regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{8,72}$",
                message = "Password must be 8-72 characters with uppercase, lowercase, number and special character")
        String password,

        @NotBlank(message = "Role is required")
        @Pattern(regexp = "FARMER|BUYER", message = "Role must be FARMER or BUYER")
        String role,

        @NotBlank(message = "District is required")
        @Size(max = 60, message = "District must be at most 60 characters")
        String district,

        @Size(max = 120, message = "Business name must be at most 120 characters")
        String businessName,

        @Pattern(regexp = "^$|^\\d{2}[A-Z]{5}\\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$", message = "Enter a valid GST number")
        String gstNumber,

        @Size(max = 255, message = "Crops list must be at most 255 characters")
        String cropsGrown) {
}
