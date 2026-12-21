package com.agrinetwork.model;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

public record Listing(
        Long id,

        @NotBlank(message = "Farmer name is required")
        @Size(min = 3, max = 60, message = "Farmer name must be between 3 and 60 characters")
        String farmerName,

        @NotBlank(message = "Mobile number is required")
        @Pattern(regexp = "^[6-9]\\d{9}$", message = "Enter a valid 10-digit Indian mobile number")
        String mobile,

        @NotBlank(message = "Crop is required")
        @Size(max = 80, message = "Crop must be at most 80 characters")
        String crop,

        @NotNull(message = "Quantity is required")
        @Min(value = 1, message = "Quantity must be at least 1 quintal")
        @Max(value = 100000, message = "Quantity must not exceed 100000 quintals")
        Integer quantityQuintal,

        @NotNull(message = "Expected price is required")
        @Min(value = 1, message = "Expected price must be at least 1")
        @Max(value = 1000000, message = "Expected price must not exceed 1000000")
        Integer expectedPrice,

        @NotBlank(message = "District is required")
        String district,

        @NotNull(message = "Status is required")
        ListingStatus status,

        LocalDateTime createdAt) {
}
