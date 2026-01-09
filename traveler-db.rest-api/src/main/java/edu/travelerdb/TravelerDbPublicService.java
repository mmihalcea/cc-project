package edu.travelerdb;

import edu.travelerdb.domain.Address;
import edu.travelerdb.domain.Attraction;
import edu.travelerdb.domain.Booking;
import edu.travelerdb.domain.User;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;

@RequestMapping("/api")
public interface TravelerDbPublicService {

    @GetMapping("/addresses")
    List<Address> getAllAddresses();

    @GetMapping("/attractions")
    List<Attraction> getAllAttractions();

    @GetMapping("/bookings")
    List<Booking> getAllBookings();

    @GetMapping("/users")
    List<User> getAllUsers();

    @PostMapping("/addresses")
    Address saveAddress(@RequestBody Address address);

    @PostMapping("/attractions")
    Attraction saveAttraction(@RequestBody Attraction attraction);

    @PostMapping("/bookings")
    Booking saveBooking(@RequestBody Booking booking);

    @PostMapping("/users")
    User saveUser(@RequestBody User user);
}
