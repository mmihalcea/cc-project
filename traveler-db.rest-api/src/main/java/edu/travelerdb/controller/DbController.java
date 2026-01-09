package edu.travelerdb.controller;

import edu.travelerdb.domain.*;
import edu.travelerdb.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@RestController
@RequestMapping("/db")
@RequiredArgsConstructor
public class DbController {

    private final AttractionRepository attractionRepository;
    private final AttractionTypeRepository attractionTypeRepository;
    private final AttractionFacilityRepository attractionFacilityRepository;
    private final AttractionPolicyTypeRepository attractionPolicyTypeRepository;
    private final AttractionReviewRepository attractionReviewRepository;
    private final PriceUnitRepository priceUnitRepository;
    private final CountyRepository countyRepository;
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final RecommendationRepository recommendationRepository;
    private final DeviceRegistrationRepository deviceRegistrationRepository;
    private final RoleRepository roleRepository;

    // ==================== ATTRACTION ENDPOINTS ====================

    @GetMapping("/attractions")
    @Transactional(readOnly = true)
    public ResponseEntity<List<Map<String, Object>>> getAllAttractions() {
        List<Attraction> attractions = attractionRepository.findAll();
        return ResponseEntity.ok(attractions.stream().map(this::mapAttractionToResponse).collect(Collectors.toList()));
    }

    @GetMapping("/attractions/{id}")
    @Transactional(readOnly = true)
    public ResponseEntity<Map<String, Object>> getAttractionById(@PathVariable Long id) {
        return attractionRepository.findById(id)
                .map(this::mapAttractionDetailsToResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/attractions")
    @Transactional
    public ResponseEntity<Map<String, Object>> createAttraction(@RequestBody Map<String, Object> request) {
        Attraction attraction = mapRequestToAttraction(request, new Attraction());
        Attraction saved = attractionRepository.save(attraction);
        return ResponseEntity.ok(mapAttractionToResponse(saved));
    }

    @PutMapping("/attractions")
    @Transactional
    public ResponseEntity<Map<String, Object>> updateAttraction(@RequestBody Map<String, Object> request) {
        Long id = ((Number) request.get("id")).longValue();
        return attractionRepository.findById(id)
                .map(attraction -> {
                    mapRequestToAttraction(request, attraction);
                    Attraction saved = attractionRepository.save(attraction);
                    return ResponseEntity.ok(mapAttractionToResponse(saved));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/attractions/{id}")
    @Transactional
    public ResponseEntity<Void> deleteAttraction(@PathVariable Long id) {
        attractionRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/attractions/search")
    @Transactional(readOnly = true)
    public ResponseEntity<Map<String, Object>> searchAttractions(@RequestBody Map<String, Object> request) {
        List<Attraction> attractions = attractionRepository.findAll();
        List<Map<String, Object>> content = attractions.stream()
                .map(this::mapAttractionToResponse)
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("content", content);
        response.put("pageNumber", 0);
        response.put("pageSize", content.size());
        response.put("totalElements", content.size());
        response.put("totalPages", 1);
        response.put("last", true);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/attractions/by-owner/{ownerId}")
    @Transactional(readOnly = true)
    public ResponseEntity<List<Map<String, Object>>> getAttractionsByOwnerId(@PathVariable Long ownerId) {
        List<Attraction> attractions = attractionRepository.findByOwnerId(ownerId);
        return ResponseEntity.ok(attractions.stream().map(this::mapAttractionToResponse).collect(Collectors.toList()));
    }

    // ==================== REFERENCE DATA ENDPOINTS ====================

    @GetMapping("/attraction-types")
    public ResponseEntity<List<Map<String, Object>>> getAttractionTypes() {
        return ResponseEntity.ok(attractionTypeRepository.findAll().stream()
                .map(t -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", (long) t.getId());
                    m.put("name", t.getName());
                    return m;
                }).collect(Collectors.toList()));
    }

    @GetMapping("/attraction-facilities")
    public ResponseEntity<List<Map<String, Object>>> getAttractionFacilities() {
        return ResponseEntity.ok(attractionFacilityRepository.findAll().stream()
                .map(f -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", (long) f.getId());
                    m.put("name", f.getType());
                    m.put("icon", f.getIconName());
                    return m;
                }).collect(Collectors.toList()));
    }

    @GetMapping("/attraction-policy-types")
    public ResponseEntity<List<Map<String, Object>>> getAttractionPolicyTypes() {
        return ResponseEntity.ok(attractionPolicyTypeRepository.findAll().stream()
                .map(p -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", p.getId());
                    m.put("name", p.getName());
                    return m;
                }).collect(Collectors.toList()));
    }

    @GetMapping("/price-units")
    public ResponseEntity<List<Map<String, Object>>> getPriceUnits() {
        return ResponseEntity.ok(priceUnitRepository.findAll().stream()
                .map(p -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", p.getId());
                    m.put("name", p.getName());
                    return m;
                }).collect(Collectors.toList()));
    }

    @GetMapping("/counties")
    public ResponseEntity<List<Map<String, Object>>> getCounties() {
        return ResponseEntity.ok(countyRepository.findAll().stream()
                .map(c -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", c.getId());
                    m.put("name", c.getName());
                    return m;
                }).collect(Collectors.toList()));
    }

    @GetMapping("/register-data")
    public ResponseEntity<Map<String, Object>> getRegisterData() {
        Map<String, Object> response = new HashMap<>();

        // Get counties
        List<Map<String, Object>> counties = countyRepository.findAll().stream()
                .map(c -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", c.getId());
                    m.put("name", c.getName());
                    return m;
                }).collect(Collectors.toList());

        // Get roles
        List<Map<String, Object>> roles = roleRepository.findAll().stream()
                .map(r -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", r.getId());
                    m.put("name", r.getName().getLabel());
                    return m;
                }).collect(Collectors.toList());

        response.put("counties", counties);
        response.put("roles", roles);
        return ResponseEntity.ok(response);
    }

    // ==================== REVIEW ENDPOINTS ====================

    @GetMapping("/reviews/attraction/{attractionId}")
    @Transactional(readOnly = true)
    public ResponseEntity<List<Map<String, Object>>> getReviewsByAttractionId(@PathVariable Long attractionId) {
        List<AttractionReview> reviews = attractionReviewRepository.findByAttractionId(attractionId);
        return ResponseEntity.ok(reviews.stream().map(this::mapReviewToResponse).collect(Collectors.toList()));
    }

    @PostMapping("/reviews")
    @Transactional
    public ResponseEntity<Map<String, Object>> createReview(@RequestBody Map<String, Object> request) {
        AttractionReview review = new AttractionReview();
        review.setTitle((String) request.get("title"));
        review.setDescription((String) request.get("description"));
        review.setRating((Integer) request.get("rating"));
        review.setDatePosted(LocalDateTime.now());

        Long attractionId = ((Number) request.get("attractionId")).longValue();
        attractionRepository.findById(attractionId).ifPresent(review::setAttraction);

        Long userId = request.get("userId") != null ? ((Number) request.get("userId")).longValue() : null;
        if (userId != null) {
            userRepository.findById(userId).ifPresent(review::setUser);
        }

        AttractionReview saved = attractionReviewRepository.save(review);
        return ResponseEntity.ok(mapReviewToResponse(saved));
    }

    // ==================== BOOKING ENDPOINTS ====================

    @GetMapping("/bookings")
    @Transactional(readOnly = true)
    public ResponseEntity<List<Map<String, Object>>> getAllBookings() {
        return ResponseEntity.ok(bookingRepository.findAll().stream()
                .map(this::mapBookingToResponse)
                .collect(Collectors.toList()));
    }

    @GetMapping("/bookings/{id}")
    @Transactional(readOnly = true)
    public ResponseEntity<Map<String, Object>> getBookingById(@PathVariable Long id) {
        return bookingRepository.findById(id)
                .map(this::mapBookingToResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/bookings/user/{userId}")
    @Transactional(readOnly = true)
    public ResponseEntity<List<Map<String, Object>>> getBookingsByUserId(@PathVariable Long userId) {
        return ResponseEntity.ok(bookingRepository.findByUserId(userId).stream()
                .map(this::mapBookingToResponse)
                .collect(Collectors.toList()));
    }

    @GetMapping("/bookings/attraction/{attractionId}")
    @Transactional(readOnly = true)
    public ResponseEntity<List<Map<String, Object>>> getBookingsByAttractionId(@PathVariable Long attractionId) {
        return ResponseEntity.ok(bookingRepository.findByAttractionId(attractionId).stream()
                .map(this::mapBookingToResponse)
                .collect(Collectors.toList()));
    }

    @PostMapping("/bookings")
    @Transactional
    public ResponseEntity<Map<String, Object>> createBooking(@RequestBody Map<String, Object> request) {
        Booking booking = new Booking();
        booking.setBookingDate(LocalDateTime.now());

        if (request.get("startDate") != null) {
            booking.setStartDate(LocalDateTime.parse((String) request.get("startDate")));
        }
        if (request.get("endDate") != null) {
            booking.setEndDate(LocalDateTime.parse((String) request.get("endDate")));
        }
        if (request.get("quantity") != null) {
            booking.setQuantity(((Number) request.get("quantity")).intValue());
        }
        if (request.get("totalPrice") != null) {
            booking.setTotalPrice(((Number) request.get("totalPrice")).doubleValue());
        }

        Long attractionId = ((Number) request.get("attractionId")).longValue();
        attractionRepository.findById(attractionId).ifPresent(booking::setAttraction);

        Long userId = request.get("userId") != null ? ((Number) request.get("userId")).longValue() : null;
        if (userId != null) {
            userRepository.findById(userId).ifPresent(booking::setUser);
        }

        Booking saved = bookingRepository.save(booking);
        return ResponseEntity.ok(mapBookingToResponse(saved));
    }

    @GetMapping("/bookings/statistics")
    @Transactional(readOnly = true)
    public ResponseEntity<Map<String, Object>> getBookingStatistics(@RequestParam Long ownerId) {
        List<Attraction> ownerAttractions = attractionRepository.findByOwnerId(ownerId);
        List<Long> attractionIds = ownerAttractions.stream().map(Attraction::getId).collect(Collectors.toList());

        List<Booking> bookings = bookingRepository.findByAttractionIdIn(attractionIds);

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalBookings", bookings.size());
        stats.put("totalRevenue", bookings.stream()
                .mapToDouble(b -> b.getTotalPrice() != null ? b.getTotalPrice() : 0)
                .sum());

        return ResponseEntity.ok(stats);
    }

    // ==================== USER ENDPOINTS ====================

    @GetMapping("/users/{id}")
    @Transactional(readOnly = true)
    public ResponseEntity<Map<String, Object>> getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
                .map(this::mapUserToResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/users/email/{email}")
    @Transactional(readOnly = true)
    public ResponseEntity<Map<String, Object>> getUserByEmail(@PathVariable String email) {
        return userRepository.findByEmail(email)
                .map(this::mapUserToResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/users/owners")
    @Transactional(readOnly = true)
    public ResponseEntity<List<Map<String, Object>>> getOwners() {
        // Return users who have ROLE_OWNER or ROLE_ADMIN role
        List<Map<String, Object>> owners = userRepository.findAll().stream()
                .filter(u -> u.getRoles().stream()
                        .anyMatch(r -> r.getName().name().equals("ROLE_OWNER") || r.getName().name().equals("ROLE_ADMIN")))
                .map(u -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", u.getId());
                    m.put("name", u.getFullName());
                    return m;
                })
                .collect(Collectors.toList());
        return ResponseEntity.ok(owners);
    }

    // ==================== RECOMMENDATION ENDPOINTS ====================

    @GetMapping("/recommendations/user/{userId}")
    @Transactional(readOnly = true)
    public ResponseEntity<List<Map<String, Object>>> getRecommendationsByUserId(@PathVariable Long userId) {
        List<Recommendation> recommendations = recommendationRepository.findByUserId(userId);
        return ResponseEntity.ok(recommendations.stream()
                .sorted((a, b) -> Long.compare(
                        b.getCount() != null ? b.getCount() : 0,
                        a.getCount() != null ? a.getCount() : 0))
                .map(r -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", r.getId());
                    m.put("attractionTypeId", r.getAttractionType() != null ? r.getAttractionType().getId() : null);
                    m.put("attractionTypeName", r.getAttractionType() != null ? r.getAttractionType().getName() : null);
                    m.put("count", r.getCount());
                    return m;
                })
                .collect(Collectors.toList()));
    }

    @PostMapping("/recommendations/increment")
    @Transactional
    public ResponseEntity<Void> incrementRecommendation(@RequestBody Map<String, Object> request) {
        Long userId = ((Number) request.get("userId")).longValue();
        Integer attractionTypeId = ((Number) request.get("attractionTypeId")).intValue();

        Optional<Recommendation> existing = recommendationRepository.findByUserIdAndAttractionTypeId(userId, attractionTypeId.longValue());
        if (existing.isPresent()) {
            Recommendation r = existing.get();
            r.setCount((r.getCount() != null ? r.getCount() : 0) + 1);
            recommendationRepository.save(r);
        } else {
            Recommendation r = new Recommendation();
            userRepository.findById(userId).ifPresent(r::setUser);
            attractionTypeRepository.findById(attractionTypeId).ifPresent(r::setAttractionType);
            r.setCount(1L);
            recommendationRepository.save(r);
        }
        return ResponseEntity.ok().build();
    }

    // ==================== DEVICE REGISTRATION ENDPOINTS ====================

    @PostMapping("/device-registration")
    @Transactional
    public ResponseEntity<Void> registerDevice(@RequestBody Map<String, Object> request) {
        String token = (String) request.get("token");
        Long userId = request.get("userId") != null ? ((Number) request.get("userId")).longValue() : null;

        if (userId != null && token != null) {
            DeviceRegistration registration = new DeviceRegistration();
            registration.setToken(token);
            userRepository.findById(userId).ifPresent(registration::setUser);
            deviceRegistrationRepository.save(registration);
        }
        return ResponseEntity.ok().build();
    }

    // ==================== MAPPING HELPERS ====================

    private Map<String, Object> mapAttractionToResponse(Attraction a) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", a.getId());
        m.put("title", a.getTitle());
        m.put("description", a.getDescription());
        m.put("price", a.getPrice());
        m.put("rating", calculateAverageRating(a.getReviews() != null ? new ArrayList<>(a.getReviews()) : Collections.emptyList()));
        m.put("reviewCount", a.getReviews() != null ? a.getReviews().size() : 0);

        // Return attractionType as object with id and name (matching UI expectations)
        if (a.getAttractionType() != null) {
            Map<String, Object> type = new HashMap<>();
            type.put("id", (long) a.getAttractionType().getId());
            type.put("name", a.getAttractionType().getName());
            m.put("attractionType", type);
        }

        // Return priceUnit as object with id and name (matching UI expectations)
        if (a.getPriceUnit() != null) {
            Map<String, Object> unit = new HashMap<>();
            unit.put("id", (long) a.getPriceUnit().getId());
            unit.put("name", a.getPriceUnit().getName());
            m.put("priceUnit", unit);
        }

        // 1x1 transparent GIF as placeholder when no image exists
        String placeholderImage = "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
        if (a.getPhotos() != null && !a.getPhotos().isEmpty()) {
            AttractionPhoto firstPhoto = a.getPhotos().iterator().next();
            m.put("image", firstPhoto.getImage() != null ? Base64.getEncoder().encodeToString(firstPhoto.getImage()) : placeholderImage);
        } else {
            m.put("image", placeholderImage);
        }

        m.put("address", mapAddressToResponse(a.getAddress()));

        return m;
    }

    private Map<String, Object> mapAttractionDetailsToResponse(Attraction a) {
        Map<String, Object> m = mapAttractionToResponse(a);

        // AttractionDetailsResponse uses 'type' instead of 'attractionType'
        // Copy attractionType to type and remove attractionType
        if (m.containsKey("attractionType")) {
            m.put("type", m.get("attractionType"));
            m.remove("attractionType");
        }

        if (a.getOwner() != null) {
            m.put("ownerId", a.getOwner().getId());
        }

        if (a.getPhotos() != null) {
            m.put("photos", a.getPhotos().stream()
                    .map(p -> {
                        Map<String, Object> photo = new HashMap<>();
                        photo.put("id", p.getId());
                        photo.put("base64", p.getImage() != null ? Base64.getEncoder().encodeToString(p.getImage()) : null);
                        return photo;
                    })
                    .collect(Collectors.toSet()));
        }

        if (a.getFacilities() != null) {
            m.put("facilities", a.getFacilities().stream()
                    .map(f -> {
                        Map<String, Object> facility = new HashMap<>();
                        facility.put("id", (long) f.getId());
                        facility.put("name", f.getType());
                        facility.put("icon", f.getIconName());
                        return facility;
                    })
                    .collect(Collectors.toSet()));
        }

        if (a.getReviews() != null) {
            m.put("reviews", a.getReviews().stream()
                    .map(this::mapReviewToResponse)
                    .collect(Collectors.toList()));
        }

        return m;
    }

    private Map<String, Object> mapAddressToResponse(Address a) {
        if (a == null) return null;
        Map<String, Object> m = new HashMap<>();
        m.put("id", a.getId());
        m.put("street", a.getStreet());
        m.put("city", a.getCity());
        m.put("postalCode", a.getPostCode());
        m.put("latitude", a.getLocation() != null ? a.getLocation().getY() : null);
        m.put("longitude", a.getLocation() != null ? a.getLocation().getX() : null);
        if (a.getCounty() != null) {
            Map<String, Object> county = new HashMap<>();
            county.put("id", (long) a.getCounty().getId());
            county.put("name", a.getCounty().getName());
            m.put("county", county);
        }
        return m;
    }

    private Map<String, Object> mapReviewToResponse(AttractionReview r) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", r.getId());
        m.put("content", r.getDescription());
        m.put("rating", r.getRating());
        m.put("authorName", r.getUser() != null ? r.getUser().getFullName() : "Anonymous");
        m.put("createdAt", r.getDatePosted());
        return m;
    }

    private Map<String, Object> mapBookingToResponse(Booking b) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", b.getId());
        m.put("attractionId", b.getAttraction() != null ? b.getAttraction().getId() : null);
        m.put("attractionTitle", b.getAttraction() != null ? b.getAttraction().getTitle() : null);
        m.put("startDate", b.getStartDate());
        m.put("endDate", b.getEndDate());
        m.put("quantity", b.getQuantity());
        m.put("totalPrice", b.getTotalPrice());
        m.put("bookingDate", b.getBookingDate());
        return m;
    }

    private Map<String, Object> mapUserToResponse(User u) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", u.getId());
        m.put("email", u.getEmail());
        m.put("fullName", u.getFullName());
        m.put("roles", u.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet()));
        return m;
    }

    private Double calculateAverageRating(List<AttractionReview> reviews) {
        if (reviews == null || reviews.isEmpty()) return 0.0;
        return reviews.stream()
                .filter(r -> r.getRating() != null)
                .mapToInt(AttractionReview::getRating)
                .average()
                .orElse(0.0);
    }

    private Attraction mapRequestToAttraction(Map<String, Object> request, Attraction attraction) {
        attraction.setTitle((String) request.get("title"));
        attraction.setDescription((String) request.get("description"));
        attraction.setPrice(request.get("price") != null ? ((Number) request.get("price")).doubleValue() : null);

        // UI sends 'type' (not 'attractionTypeId')
        if (request.get("type") != null) {
            Integer typeId = ((Number) request.get("type")).intValue();
            attractionTypeRepository.findById(typeId).ifPresent(attraction::setAttractionType);
        }

        // UI sends 'priceUnit' (not 'priceUnitId')
        if (request.get("priceUnit") != null) {
            Integer priceUnitId = ((Number) request.get("priceUnit")).intValue();
            priceUnitRepository.findById(priceUnitId).ifPresent(attraction::setPriceUnit);
        }

        if (request.get("ownerId") != null) {
            Long ownerId = ((Number) request.get("ownerId")).longValue();
            userRepository.findById(ownerId).ifPresent(attraction::setOwner);
        }

        // Handle address - UI sends nested address object
        @SuppressWarnings("unchecked")
        Map<String, Object> addressData = (Map<String, Object>) request.get("address");
        if (addressData != null) {
            Address address = attraction.getAddress() != null ? attraction.getAddress() : new Address();
            address.setStreet((String) addressData.get("street"));
            address.setNumber((String) addressData.get("streetNumber"));  // UI sends 'streetNumber', entity uses 'number'
            address.setCity((String) addressData.get("city"));
            address.setPostCode((String) addressData.get("postCode"));

            // Parse lat/lon from strings
            String latStr = (String) addressData.get("lat");
            String lonStr = (String) addressData.get("lon");
            if (latStr != null && lonStr != null && !latStr.isEmpty() && !lonStr.isEmpty()) {
                try {
                    double lat = Double.parseDouble(latStr);
                    double lon = Double.parseDouble(lonStr);
                    org.locationtech.jts.geom.GeometryFactory gf = new org.locationtech.jts.geom.GeometryFactory();
                    address.setLocation(gf.createPoint(new org.locationtech.jts.geom.Coordinate(lon, lat)));
                } catch (NumberFormatException e) {
                    log.warn("Could not parse lat/lon: {} / {}", latStr, lonStr);
                }
            }

            // UI sends 'county' as Long ID
            if (addressData.get("county") != null) {
                Long countyId = ((Number) addressData.get("county")).longValue();
                countyRepository.findById(countyId).ifPresent(address::setCounty);
            }

            attraction.setAddress(address);
        }

        // Handle facilities - UI sends 'facilities' as Set<Long>
        @SuppressWarnings("unchecked")
        Collection<Number> facilityIds = (Collection<Number>) request.get("facilities");
        if (facilityIds != null && !facilityIds.isEmpty()) {
            Set<AttractionFacility> facilities = new HashSet<>();
            for (Number fid : facilityIds) {
                attractionFacilityRepository.findById(fid.intValue()).ifPresent(facilities::add);
            }
            attraction.setFacilities(facilities);
        }

        // Handle files/photos - UI sends 'files' with base64 data
        @SuppressWarnings("unchecked")
        Collection<?> filesData = (Collection<?>) request.get("files");
        if (filesData != null && !filesData.isEmpty()) {
            Set<AttractionPhoto> photos = new HashSet<>();
            for (Object fileObj : filesData) {
                if (fileObj == null) continue;

                AttractionPhoto photo = new AttractionPhoto();
                String base64 = null;

                // Handle both Map and object types
                if (fileObj instanceof Map) {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> fileData = (Map<String, Object>) fileObj;
                    base64 = (String) fileData.get("base64");
                } else if (fileObj instanceof String) {
                    base64 = (String) fileObj;
                }

                if (base64 != null && !base64.isEmpty()) {
                    // Remove data URL prefix if present
                    if (base64.contains(",")) {
                        base64 = base64.substring(base64.indexOf(",") + 1);
                    }
                    try {
                        photo.setImage(Base64.getDecoder().decode(base64));
                        photo.setAttraction(attraction);
                        photos.add(photo);
                    } catch (IllegalArgumentException e) {
                        log.warn("Could not decode base64 image: {}", e.getMessage());
                    }
                }
            }
            if (!photos.isEmpty()) {
                attraction.setPhotos(photos);
            }
        }

        return attraction;
    }
}
