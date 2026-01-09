package edu.travelerbusiness.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttractionReviewRequest {
    private Long attractionId;
    private Long userId;
    private String content;
    private Integer rating;
}
