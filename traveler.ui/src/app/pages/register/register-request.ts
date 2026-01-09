import {AddressDetails} from "../attractions/add-attraction-dialog/add-attraction-request";

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  roleId: number;
  address: AddressDetails;
}
