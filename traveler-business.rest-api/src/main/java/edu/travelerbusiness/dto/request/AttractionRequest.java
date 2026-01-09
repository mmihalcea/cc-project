package edu.travelerbusiness.dto.request;

import edu.travelerbusiness.dto.response.PhotoDetails;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttractionRequest {
    private Long id;
    private String title;
    private String description;
    private Double price;
    private Long priceUnit;           // UI sends 'priceUnit'
    private Long type;                 // UI sends 'type'
    private AddressRequest address;
    private Set<Long> facilities;      // UI sends 'facilities'
    private List<PolicyRequest> policies;
    private Set<PhotoDetails> files;   // UI sends 'files'
    private Long ownerId;
}
