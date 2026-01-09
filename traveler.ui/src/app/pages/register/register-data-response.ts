import {CountyResponse} from "../../shared/models/county-response";
import {IdNameResponse} from "../../shared/models/id-name-response";

export interface RegisterDataResponse {
  counties: CountyResponse[];
  roles: IdNameResponse[];
}
