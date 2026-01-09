import {AttractionPolicyResponse} from "./attraction-policy-response";
import {AttractionFacilityResponse} from "./attraction-facility-response";
import {CountyResponse} from "../../shared/models/county-response";
import {IdNameResponse} from "../../shared/models/id-name-response";

export interface AddAttractionDataResponse {
  policyTypes: AttractionPolicyResponse[];
  facilities: AttractionFacilityResponse[];
  counties: CountyResponse[];
  types: IdNameResponse[];
  priceUnits: IdNameResponse[];
  owners: IdNameResponse[];
}
