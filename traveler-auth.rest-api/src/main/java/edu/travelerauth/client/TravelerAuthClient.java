package edu.travelerauth.client;

import edu.travelerauth.service.AuthenticationPublicService;
import org.springframework.cloud.openfeign.FeignClient;

@FeignClient(name = "traveler-auth-service", url = "${traveler-auth-service.url:http://localhost:8081}")
public interface TravelerAuthClient extends AuthenticationPublicService {


}
