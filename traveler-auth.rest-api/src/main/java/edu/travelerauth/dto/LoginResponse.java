package edu.travelerauth.dto;

import java.util.List;
import java.util.Map;

public record LoginResponse(String token, String type, String username, List<Map<String, String>> authorities) {
    public LoginResponse(String token, String username, List<Map<String, String>> authorities) {
        this(token, "Bearer", username, authorities);
    }
}
