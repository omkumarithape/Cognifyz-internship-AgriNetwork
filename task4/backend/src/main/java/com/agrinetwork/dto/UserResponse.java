package com.agrinetwork.dto;

import com.agrinetwork.model.User;

public record UserResponse(
        Long id,
        String fullName,
        String email,
        String mobile,
        String role,
        String district,
        String businessName) {

    public static UserResponse from(User user) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getMobile(),
                user.getRole().name(),
                user.getDistrict(),
                user.getBusinessName());
    }
}
