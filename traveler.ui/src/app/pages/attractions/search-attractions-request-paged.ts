import {SearchAttractionsRequest} from "./search-attractions-request";

export interface SearchAttractionsRequestPaged extends SearchAttractionsRequest {
  pageNr: number;
  pageSize: number;
}
