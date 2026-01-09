package edu.travelerbusiness.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PolicyRequest {
    private Long id;
    private Long policyTypeId;
    private String description;
}
