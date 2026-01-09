package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AddAttractionDataResponse {
    private List<IdNameResponse> types;
    private List<AttractionFacilityResponse> facilities;
    private List<AttractionPolicyTypeResponse> policyTypes;
    private List<IdNameResponse> priceUnits;
    private List<CountyResponse> counties;
    private List<IdNameResponse> owners;
}
