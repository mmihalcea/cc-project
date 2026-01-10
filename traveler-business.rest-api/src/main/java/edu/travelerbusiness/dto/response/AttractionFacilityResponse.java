package edu.travelerbusiness.dto.response;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttractionFacilityResponse {
    private Long id;

    @JsonAlias("name")
    @JsonProperty("type")
    private String type;

    @JsonAlias("icon")
    @JsonProperty("iconName")
    private String iconName;
}
