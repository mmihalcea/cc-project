package edu.travelerbusiness.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingRequest {
    private Long id;
    private Long attractionId;
    private Long userId;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer startHour;
    private Integer endHour;
    private Integer quantity;
    private Double totalPrice;
}
