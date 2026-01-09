import {AddPolicyModel} from "./add-policy-model";
import {PhotoDetailsModel} from "./photo-details-model";

export interface AddAttractionRequest {
  id?: number,
  title: string;
  description: string;
  type: number;
  facilities: number[] | undefined;
  policies: AddPolicyModel[]
  files: PhotoDetailsModel[];
  address: AddressDetails,
  price?: number | null;
  priceUnit?: number | null
  ownerId?: number | null;
}


export interface AddressDetails {
  county: number;
  postCode: string;
  street: string;
  city: string;
  streetNumber: string
  lat: string;
  lon: string;
}
