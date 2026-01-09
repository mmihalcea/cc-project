package edu.travelerauth.controller;

import edu.travelerauth.client.TravelerDbClient;
import edu.travelerauth.domain.User;
import edu.travelerauth.dto.LoginResponse;
import edu.travelerauth.dto.LoginUserDto;
import edu.travelerauth.dto.SignupUserDto;
import edu.travelerauth.service.impl.AuthenticationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@RequestMapping("/auth")
@RestController
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationService authenticationService;
    private final TravelerDbClient travelerDbClient;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginUserDto loginUserDto) {
        LoginResponse response = authenticationService.login(loginUserDto);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/signup")
    public ResponseEntity<User> signup(@RequestBody SignupUserDto signupUserDto) {
        User user = authenticationService.signup(signupUserDto);
        return ResponseEntity.ok(user);
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody Map<String, Object> request) {
        SignupUserDto signupDto = new SignupUserDto(
                (String) request.get("fullName"),
                (String) request.get("email"),
                (String) request.get("password")
        );
        User user = authenticationService.signup(signupDto);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "User registered successfully");
        response.put("userId", user.getId());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/register-data")
    public ResponseEntity<Map<String, Object>> getRegisterData() {
        try {
            Map<String, Object> data = travelerDbClient.getRegisterData();
            return ResponseEntity.ok(data);
        } catch (Exception e) {
            log.error("Failed to fetch register data from db service", e);
            Map<String, Object> response = new HashMap<>();
            response.put("counties", Collections.emptyList());
            response.put("roles", Collections.emptyList());
            return ResponseEntity.ok(response);
        }
    }

    @PostMapping("/update-device-token")
    public ResponseEntity<Void> updateDeviceToken(@RequestBody String token) {
        // Firebase device token registration - just acknowledge for now
        log.debug("Received device token update: {}", token);
        return ResponseEntity.ok().build();
    }
}
