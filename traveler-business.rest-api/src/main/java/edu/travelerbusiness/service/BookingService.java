package edu.travelerbusiness.service;

import edu.travelerbusiness.dto.request.BookingRequest;
import edu.travelerbusiness.dto.response.BookingResponse;
import edu.travelerbusiness.dto.response.BookingStatisticsResponse;
import edu.travelerbusiness.dto.response.ResponseMessage;

import java.util.List;

public interface BookingService {

    ResponseMessage bookAttraction(Long attractionId, BookingRequest request, Long userId);

    List<BookingResponse> getMyBookings(Long userId, boolean isOwner);

    BookingStatisticsResponse getBookingStatistics(Long userId, boolean isOwner);
}
