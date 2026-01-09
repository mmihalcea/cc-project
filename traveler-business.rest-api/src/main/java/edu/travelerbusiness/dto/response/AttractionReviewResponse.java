package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttractionReviewResponse {
    private Long id;
    private String content;
    private Integer rating;
    private String authorName;
    private LocalDateTime createdAt;
}
