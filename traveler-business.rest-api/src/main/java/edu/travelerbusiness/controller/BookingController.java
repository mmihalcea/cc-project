package edu.travelerbusiness.controller;

import edu.travelerbusiness.dto.request.BookingRequest;
import edu.travelerbusiness.dto.response.BookingResponse;
import edu.travelerbusiness.dto.response.BookingStatisticsResponse;
import edu.travelerbusiness.dto.response.ResponseMessage;
import edu.travelerbusiness.dto.response.UserResponse;
import edu.travelerbusiness.service.BookingService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/booking")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PreAuthorize("hasAnyRole('ROLE_USER', 'ROLE_ADMIN', 'ROLE_OWNER')")
    @PostMapping("/{attractionId}")
    public ResponseEntity<ResponseMessage> bookAttraction(
            @PathVariable Long attractionId,
            @RequestBody BookingRequest request,
            @AuthenticationPrincipal UserResponse user) {
        ResponseMessage response = bookingService.bookAttraction(attractionId, request, user.getId());
        return new ResponseEntity<>(response, response.isError() ? HttpStatus.BAD_REQUEST : HttpStatus.OK);
    }

    @PreAuthorize("hasAnyRole('ROLE_USER', 'ROLE_ADMIN', 'ROLE_OWNER')")
    @GetMapping("/my-bookings")
    public ResponseEntity<List<BookingResponse>> getMyBookings(
            @AuthenticationPrincipal UserResponse user) {
        boolean isOwner = user.getRoles().contains("ROLE_OWNER");
        return ResponseEntity.ok(bookingService.getMyBookings(user.getId(), isOwner));
    }

    @PreAuthorize("hasAnyRole('ROLE_OWNER', 'ROLE_ADMIN')")
    @GetMapping("/statistics")
    public ResponseEntity<BookingStatisticsResponse> getBookingStatistics(
            @AuthenticationPrincipal UserResponse user) {
        boolean isOwner = user.getRoles().contains("ROLE_OWNER");
        return ResponseEntity.ok(bookingService.getBookingStatistics(user.getId(), isOwner));
    }
}
