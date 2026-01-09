package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttractionDetailsResponse {
    private Long id;
    private String title;
    private String description;
    private Double price;
    private IdNameResponse priceUnit;
    private IdNameResponse type;
    private Double rating;
    private Integer reviewCount;
    private AddressResponse address;
    private Set<PhotoDetails> photos;
    private Set<AttractionFacilityResponse> facilities;
    private Set<AttractionPolicyResponse> policies;
    private List<AttractionReviewResponse> reviews;
    private Long ownerId;
}
