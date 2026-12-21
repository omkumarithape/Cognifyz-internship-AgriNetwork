package com.agrinetwork.model;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record MarketPrice(
        Long id,

        @NotBlank(message = "Market name is required")
        @Size(max = 120, message = "Market name must be at most 120 characters")
        String market,

        @NotBlank(message = "District is required")
        @Size(max = 60, message = "District must be at most 60 characters")
        String district,

        @NotBlank(message = "Crop is required")
        @Size(max = 80, message = "Crop must be at most 80 characters")
        String crop,

        @NotNull(message = "Price per quintal is required")
        @Min(value = 1, message = "Price must be at least 1")
        @Max(value = 1000000, message = "Price must not exceed 1000000")
        Integer pricePerQuintal,

        LocalDate updatedOn) {
}
