import {AddAttractionDataResponse} from "./add-attraction-data-response";
import {AttractionDetailsResponse} from "./attraction-details/attraction-details-response";

export interface UpdateAttractionDataResponse {
  formData: AddAttractionDataResponse;
  attractionData: AttractionDetailsResponse;
}
