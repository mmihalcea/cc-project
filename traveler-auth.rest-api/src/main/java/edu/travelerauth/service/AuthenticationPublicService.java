package edu.travelerauth.service;

import edu.travelerauth.dto.LoginResponse;
import edu.travelerauth.dto.LoginUserDto;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

public interface AuthenticationPublicService {


    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginUserDto loginUserDto);
}