package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {
    private Long id;
    private Long attractionId;
    private String attractionTitle;
    private String attractionPhoto;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer startHour;
    private Integer endHour;
    private Integer quantity;
    private Double totalPrice;
    private LocalDateTime bookingDate;
    private String status;
}
