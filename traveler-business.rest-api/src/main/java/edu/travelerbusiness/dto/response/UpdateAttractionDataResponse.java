package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateAttractionDataResponse {
    private AddAttractionDataResponse formData;
    private AttractionDetailsResponse attractionData;
}
