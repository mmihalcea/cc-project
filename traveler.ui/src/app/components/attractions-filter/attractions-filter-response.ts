import {IdNameResponse} from "../../shared/models/id-name-response";
import {SortFieldResponse} from "./sort-field-response";

export interface AttractionsFilterResponse {
  attractionTypes: IdNameResponse[];
  facilities: IdNameResponse[];
  sortFields: SortFieldResponse[];
}
