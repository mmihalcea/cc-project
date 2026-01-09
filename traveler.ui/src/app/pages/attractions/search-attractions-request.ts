import {SortField} from "../../components/attractions-filter/sort-field-response";

export interface SearchAttractionsRequest {
  lat?: number;
  lon?: number;
  sortField: SortField | null;
  distance?: number | null;
  attractionTypes: number[] | null;
  facilities: number[] | null;
  title: string | null;
}
