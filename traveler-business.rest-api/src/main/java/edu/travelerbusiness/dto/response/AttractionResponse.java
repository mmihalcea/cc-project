package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttractionResponse {
    private Long id;
    private String title;
    private String description;
    private Double price;
    private IdNameResponse priceUnit;
    private IdNameResponse attractionType;
    private Double rating;
    private Integer reviewCount;
    private String image;
    private Double distance;
    private AddressResponse address;
}
