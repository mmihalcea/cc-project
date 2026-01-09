package edu.travelerauth.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.Map;

@FeignClient(name = "traveler-db-service", url = "${traveler-db-service.url}")
public interface TravelerDbClient {

    @GetMapping("/db/register-data")
    Map<String, Object> getRegisterData();
}
