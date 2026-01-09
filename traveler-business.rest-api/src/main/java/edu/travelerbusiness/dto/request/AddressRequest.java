package edu.travelerbusiness.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AddressRequest {
    private Long id;
    private String street;
    private String streetNumber;      // UI sends 'streetNumber'
    private String city;
    private String postCode;          // UI sends 'postCode'
    private String lat;               // UI sends 'lat' as String
    private String lon;               // UI sends 'lon' as String
    private Long county;              // UI sends 'county'
}
