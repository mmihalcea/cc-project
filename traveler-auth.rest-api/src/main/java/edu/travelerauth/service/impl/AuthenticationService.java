package edu.travelerauth.service.impl;

import edu.travelerauth.domain.User;
import edu.travelerauth.dto.LoginResponse;
import edu.travelerauth.dto.LoginUserDto;
import edu.travelerauth.dto.SignupUserDto;
import edu.travelerauth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final AuthenticationManager authenticationManager;
    private final JWTService jwtService;
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public LoginResponse login(LoginUserDto loginPayload) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginPayload.email(),
                        loginPayload.password()
                )
        );
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String jwtToken = jwtService.generateToken(userDetails);

        // Format authorities as [{authority: "ROLE_USER"}] for frontend compatibility
        List<Map<String, String>> authorities = userDetails.getAuthorities().stream()
                .map(auth -> Map.of("authority", auth.getAuthority()))
                .collect(Collectors.toList());

        // If no authorities, default to ROLE_USER
        if (authorities.isEmpty()) {
            authorities = List.of(Map.of("authority", "ROLE_USER"));
        }

        return new LoginResponse(jwtToken, userDetails.getUsername(), authorities);
    }

    public User signup(SignupUserDto signupPayload) {
        User user = new User();
        user.setFullName(signupPayload.fullName());
        user.setEmail(signupPayload.email());
        user.setPassword(passwordEncoder.encode(signupPayload.password()));
        return userRepository.save(user);
    }
}
