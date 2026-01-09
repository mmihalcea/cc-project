package edu.travelerdb;

import edu.travelerdb.domain.Address;
import edu.travelerdb.domain.Attraction;
import edu.travelerdb.domain.Booking;
import edu.travelerdb.domain.User;
import edu.travelerdb.repository.AddressRepository;
import edu.travelerdb.repository.AttractionRepository;
import edu.travelerdb.repository.BookingRepository;
import edu.travelerdb.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TravelerDbServiceImpl implements TravelerDbPublicService {


    private final AddressRepository addressRepository;
    private final AttractionRepository attractionRepository;
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    @Override
    public List<Address> getAllAddresses() {
        return addressRepository.findAll();
    }

    @Override
    public List<Attraction> getAllAttractions() {
        return attractionRepository.findAll();
    }

    @Override
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public Address saveAddress(Address address) {
        return addressRepository.save(address);
    }

    @Override
    public Attraction saveAttraction(Attraction attraction) {
        return attractionRepository.save(attraction);
    }

    @Override
    public Booking saveBooking(Booking booking) {
        return bookingRepository.save(booking);
    }

    @Override
    public User saveUser(User user) {
        return userRepository.save(user);
    }
}
