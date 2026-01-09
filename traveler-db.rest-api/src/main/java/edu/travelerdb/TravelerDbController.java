package edu.travelerdb;

import edu.travelerdb.domain.Address;
import edu.travelerdb.domain.Attraction;
import edu.travelerdb.domain.Booking;
import edu.travelerdb.domain.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class TravelerDbController {

    @Autowired
    private TravelerDbServiceImpl travelerDbService;

    @GetMapping("/addresses")
    public List<Address> getAllAddresses() {
        return travelerDbService.getAllAddresses();
    }

    @GetMapping("/attractions-legacy")
    public List<Attraction> getAllAttractions() {
        return travelerDbService.getAllAttractions();
    }

    @GetMapping("/bookings-legacy")
    public List<Booking> getAllBookings() {
        return travelerDbService.getAllBookings();
    }

    @GetMapping("/users-legacy")
    public List<User> getAllUsers() {
        return travelerDbService.getAllUsers();
    }

    @PostMapping("/addresses")
    public Address saveAddress(@RequestBody Address address) {
        return travelerDbService.saveAddress(address);
    }

    @PostMapping("/attractions-legacy")
    public Attraction saveAttraction(@RequestBody Attraction attraction) {
        return travelerDbService.saveAttraction(attraction);
    }

    @PostMapping("/bookings-legacy")
    public Booking saveBooking(@RequestBody Booking booking) {
        return travelerDbService.saveBooking(booking);
    }

    @PostMapping("/users-legacy")
    public User saveUser(@RequestBody User user) {
        return travelerDbService.saveUser(user);
    }
}
