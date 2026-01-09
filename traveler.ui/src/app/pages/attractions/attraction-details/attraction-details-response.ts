import {AttractionFacilityResponse} from "../attraction-facility-response";
import {AddressResponse} from "./address-response";
import {IdNameResponse} from "../../../shared/models/id-name-response";
import {AttractionDetailsPolicyResponse} from "./AttractionDetailsPolicyResponse";
import {AttractionReviewResponse} from "./attraction-reviews/attraction-review-response.model";
import {PhotoDetailsModel} from "../add-attraction-dialog/photo-details-model";

export interface AttractionDetailsResponse {
  id: number;
  title: string;
  description: string;
  type: IdNameResponse;
  images: PhotoDetailsModel[];
  facilities: AttractionFacilityResponse[];
  policies: AttractionDetailsPolicyResponse[];
  address: AddressResponse;
  price: number;
  priceUnit: IdNameResponse;
  reviews: AttractionReviewResponse[];
  owner: IdNameResponse;
}
