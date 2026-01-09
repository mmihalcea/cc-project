package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttractionFilterDataResponse {
    private List<IdNameResponse> attractionTypes;
    private List<AttractionFacilityResponse> facilities;
    private List<SortFieldResponse> sortFields;
}
