package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PerAttractionStatisticsResponse {
    private Long attractionId;
    private String attractionName;
    private Double revenue;
    private Integer bookingCount;
}
