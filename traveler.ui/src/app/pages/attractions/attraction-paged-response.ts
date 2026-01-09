import {IdNameResponse} from "../../shared/models/id-name-response";

export interface AttractionPagedResponse {
  content: AttractionResponse[];
  pageNumber?: number;
  pageSize?: number;
  totalElements?: number;
  totalPages?: number;
}

export interface AttractionResponse {
  id: number;
  title: string;
  lon: number,
  lat:number,
  image: string
  attractionType: IdNameResponse,
  price: number,
  priceUnit: IdNameResponse
  rating: number
}
