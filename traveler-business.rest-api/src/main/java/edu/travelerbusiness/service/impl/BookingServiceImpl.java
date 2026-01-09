package edu.travelerbusiness.service.impl;

import edu.travelerbusiness.client.TravelerDbClient;
import edu.travelerbusiness.dto.request.BookingRequest;
import edu.travelerbusiness.dto.response.*;
import edu.travelerbusiness.service.BookingService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final TravelerDbClient travelerDbClient;

    @Override
    public ResponseMessage bookAttraction(Long attractionId, BookingRequest request, Long userId) {
        log.debug("Creating booking for attraction {} by user {}", attractionId, userId);
        try {
            request.setAttractionId(attractionId);
            request.setUserId(userId);

            // Calculate total price
            AttractionDetailsResponse attraction = travelerDbClient.getAttractionById(attractionId);
            Double totalPrice = calculatePrice(attraction, request);
            request.setTotalPrice(totalPrice);

            travelerDbClient.createBooking(request);
            return new ResponseMessage("Rezervare efectuata cu succes!", false);
        } catch (Exception e) {
            log.error("Error creating booking", e);
            return new ResponseMessage("Eroare la efectuarea rezervarii!", true);
        }
    }

    @Override
    public List<BookingResponse> getMyBookings(Long userId, boolean isOwner) {
        log.debug("Getting bookings for user {} (isOwner: {})", userId, isOwner);
        if (isOwner) {
            return travelerDbClient.getBookingsByOwnerId(userId);
        } else {
            return travelerDbClient.getBookingsByUserId(userId);
        }
    }

    @Override
    public BookingStatisticsResponse getBookingStatistics(Long userId, boolean isOwner) {
        log.debug("Getting booking statistics for user {} (isOwner: {})", userId, isOwner);

        List<Long> attractionIds;
        if (isOwner) {
            List<AttractionResponse> attractions = travelerDbClient.getAttractionsByOwnerId(userId);
            attractionIds = attractions.stream()
                    .map(AttractionResponse::getId)
                    .collect(Collectors.toList());
        } else {
            attractionIds = List.of();
        }

        if (attractionIds.isEmpty()) {
            return new BookingStatisticsResponse(0.0, 0, List.of(), List.of());
        }

        return travelerDbClient.getBookingStatistics(attractionIds);
    }

    private Double calculatePrice(AttractionDetailsResponse attraction, BookingRequest request) {
        if (attraction.getPrice() == null) {
            return 0.0;
        }

        Double basePrice = attraction.getPrice();
        int quantity = request.getQuantity() != null ? request.getQuantity() : 1;

        String priceUnitName = attraction.getPriceUnit() != null ? attraction.getPriceUnit().getName() : "zi";

        if ("ora".equalsIgnoreCase(priceUnitName) || "hour".equalsIgnoreCase(priceUnitName)) {
            // Price per hour
            int hours = 1;
            if (request.getStartHour() != null && request.getEndHour() != null) {
                hours = request.getEndHour() - request.getStartHour();
                if (hours <= 0) hours = 1;
            }
            return basePrice * hours * quantity;
        } else {
            // Price per day
            long days = 1;
            if (request.getStartDate() != null && request.getEndDate() != null) {
                days = ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate()) + 1;
                if (days <= 0) days = 1;
            }
            return basePrice * days * quantity;
        }
    }
}
