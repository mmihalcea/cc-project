package edu.travelerauth.utils;

import lombok.Getter;

@Getter
public enum RoleName {
    ROLE_USER("Utilizator"),
    ROLE_ADMIN("Admin"),
    ROLE_OWNER("Proprietar");

    private final String label;

    RoleName(String s) {
        label = s;
    }
}
