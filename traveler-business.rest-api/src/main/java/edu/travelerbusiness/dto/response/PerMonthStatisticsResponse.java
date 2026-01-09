package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PerMonthStatisticsResponse {
    private Integer month;
    private Integer year;
    private Double revenue;
    private Integer bookingCount;
}
