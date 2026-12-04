package com.pulsetrack.api.Auth;

import java.util.UUID;

import com.pulsetrack.api.User.User;

public record LoginResponse(
        UUID id,
        String email,
        String displayName
) {
    public static LoginResponse from(User user) {
        return new LoginResponse(user.getId(), user.getEmail(), user.getDisplayName());
    }
}
