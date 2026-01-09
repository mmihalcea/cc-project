package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingStatisticsResponse {
    private Double totalRevenue;
    private Integer totalBookings;
    private List<PerMonthStatisticsResponse> perMonth;
    private List<PerAttractionStatisticsResponse> perAttraction;
}
