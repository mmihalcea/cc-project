package edu.travelerbusiness.dto.request;

import edu.travelerbusiness.dto.response.SortFieldResponse;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SearchAttractionRequest {
    private String searchText;
    private Set<Long> typeIds;
    private Integer pageNr;
    private Integer pageSize;
    private Double latitude;
    private Double longitude;
    private Integer distance;
    private Set<Integer> recommendationTypeIds;
    private SortFieldResponse sortField;
}
