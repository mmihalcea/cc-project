import {AddressResponse} from "../attractions/attraction-details/address-response";

export interface BookingResponse{
  id: number;
  startDate: string;
  endDate: string;
  bookingDate: string;
  quantity: number;
  totalPrice: number;
  attractionName: string;
  attractionPhoto: string;
  attractionAddress: AddressResponse;
}
