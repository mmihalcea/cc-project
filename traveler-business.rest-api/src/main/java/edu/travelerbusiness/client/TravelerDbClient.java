package edu.travelerbusiness.client;

import edu.travelerbusiness.dto.request.*;
import edu.travelerbusiness.dto.response.*;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@FeignClient(name = "traveler-db-service", url = "${traveler-db-service.url}")
public interface TravelerDbClient {

    // ==================== ATTRACTION OPERATIONS ====================

    @GetMapping("/db/attractions")
    List<AttractionResponse> getAllAttractions();

    @GetMapping("/db/attractions/{id}")
    AttractionDetailsResponse getAttractionById(@PathVariable("id") Long id);

    @PostMapping("/db/attractions")
    AttractionResponse createAttraction(@RequestBody AttractionRequest request);

    @PutMapping("/db/attractions")
    AttractionResponse updateAttraction(@RequestBody AttractionRequest request);

    @DeleteMapping("/db/attractions/{id}")
    void deleteAttraction(@PathVariable("id") Long id);

    @PostMapping("/db/attractions/search")
    PageResponse<AttractionResponse> searchAttractions(@RequestBody SearchAttractionRequest request);

    @GetMapping("/db/attractions/by-owner/{ownerId}")
    List<AttractionResponse> getAttractionsByOwnerId(@PathVariable("ownerId") Long ownerId);

    // ==================== ATTRACTION REFERENCE DATA ====================

    @GetMapping("/db/attraction-types")
    List<IdNameResponse> getAttractionTypes();

    @GetMapping("/db/attraction-facilities")
    List<AttractionFacilityResponse> getAttractionFacilities();

    @GetMapping("/db/attraction-policy-types")
    List<AttractionPolicyTypeResponse> getAttractionPolicyTypes();

    @GetMapping("/db/price-units")
    List<IdNameResponse> getPriceUnits();

    @GetMapping("/db/counties")
    List<CountyResponse> getCounties();

    // ==================== REVIEW OPERATIONS ====================

    @GetMapping("/db/reviews/attraction/{attractionId}")
    List<AttractionReviewResponse> getReviewsByAttractionId(@PathVariable("attractionId") Long attractionId);

    @PostMapping("/db/reviews")
    AttractionReviewResponse createReview(@RequestBody AttractionReviewRequest request);

    // ==================== BOOKING OPERATIONS ====================

    @GetMapping("/db/bookings")
    List<BookingResponse> getAllBookings();

    @GetMapping("/db/bookings/{id}")
    BookingResponse getBookingById(@PathVariable("id") Long id);

    @GetMapping("/db/bookings/user/{userId}")
    List<BookingResponse> getBookingsByUserId(@PathVariable("userId") Long userId);

    @GetMapping("/db/bookings/attraction/{attractionId}")
    List<BookingResponse> getBookingsByAttractionId(@PathVariable("attractionId") Long attractionId);

    @GetMapping("/db/bookings/owner/{ownerId}")
    List<BookingResponse> getBookingsByOwnerId(@PathVariable("ownerId") Long ownerId);

    @PostMapping("/db/bookings")
    BookingResponse createBooking(@RequestBody BookingRequest request);

    @GetMapping("/db/bookings/statistics")
    BookingStatisticsResponse getBookingStatistics(@RequestParam("attractionIds") List<Long> attractionIds);

    // ==================== USER OPERATIONS ====================

    @GetMapping("/db/users/{id}")
    UserResponse getUserById(@PathVariable("id") Long id);

    @GetMapping("/db/users/email/{email}")
    UserResponse getUserByEmail(@PathVariable("email") String email);

    @GetMapping("/db/users/owners")
    List<IdNameResponse> getOwners();

    // ==================== RECOMMENDATION OPERATIONS ====================

    @GetMapping("/db/recommendations/user/{userId}")
    List<RecommendationResponse> getRecommendationsByUserId(@PathVariable("userId") Long userId);

    @PostMapping("/db/recommendations")
    void saveRecommendation(@RequestBody RecommendationRequest request);

    // ==================== DEVICE REGISTRATION ====================

    @GetMapping("/db/device-registrations")
    List<DeviceRegistrationResponse> getAllDeviceRegistrations();
}
