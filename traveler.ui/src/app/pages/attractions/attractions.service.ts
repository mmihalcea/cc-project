import {Injectable} from '@angular/core';
import {environment} from "../../../environments/environment";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Observable} from "rxjs";
import {AddAttractionDataResponse} from "./add-attraction-data-response";
import {AddAttractionRequest} from "./add-attraction-dialog/add-attraction-request";
import {NominatimAddressSearchResponse} from "../../utils/nominatim-address-search-response";
import {AttractionPagedResponse} from "./attraction-paged-response";
import {SearchAttractionsRequest} from "./search-attractions-request";
import {AttractionDetailsResponse} from "./attraction-details/attraction-details-response";
import {AttractionsFilterResponse} from "../../components/attractions-filter/attractions-filter-response";
import {AttractionReviewRequest} from "./attraction-details/attraction-reviews/attraction-review-request.model";
import {UpdateAttractionDataResponse} from "./update-attraction-data-response";
import {ResponseMessage} from "../../core/auth/model/response-message";


@Injectable({
  providedIn: 'root'
})
export class AttractionsService {
  private readonly addAttractionDataUrl = environment.apiUrl + '/attraction/add-attraction-data';
  private readonly updateAttractionDataUrl = environment.apiUrl + '/attraction/update-attraction-data';
  private readonly attractionSearchUrl = environment.apiUrl + '/attraction/search';
  private readonly attractionUrl = environment.apiUrl + '/attraction';
  private readonly attractionFilterUrl = environment.apiUrl + '/attraction/filter-data';
  private readonly recommendationsUrl = environment.apiUrl + '/attraction/recommendations';
  private readonly nominatimSearchUrl = environment.nominatimApiUrl + '/search';

  constructor(private http: HttpClient) {
  }


  getAddAttractionData(): Observable<AddAttractionDataResponse> {
    return this.http.get<AddAttractionDataResponse>(this.addAttractionDataUrl);
  }

  addAttraction(request: AddAttractionRequest) {
    return this.http.post<ResponseMessage>(this.attractionUrl, request);
  }

  updateAttraction(request: AddAttractionRequest) {
    return this.http.put<ResponseMessage>(this.attractionUrl, request);
  }

  searchAddress(street: string, county: string): Observable<NominatimAddressSearchResponse[]> {
    let headers = new HttpHeaders();
    headers = headers.set('accept-language', 'ro');
    return this.http.get<NominatimAddressSearchResponse[]>(this.nominatimSearchUrl + '?addressdetails=1&format=json&limit=5&county=' + county + '&street=' + street, {headers: headers});
  }

  searchAttraction(request: SearchAttractionsRequest): Observable<AttractionPagedResponse> {
    return this.http.post<AttractionPagedResponse>(this.attractionSearchUrl, request);
  }

  getAttractionDetails(attractionId: string) {
    return this.http.get<AttractionDetailsResponse>(this.attractionUrl + '/' + attractionId);
  }

  getAttractionsFilters() {
    return this.http.get<AttractionsFilterResponse>(this.attractionFilterUrl);
  }

  addReview(request: AttractionReviewRequest, attractionId: number) {
    return this.http.post<AttractionDetailsResponse>(this.attractionUrl + '/' + attractionId + '/add-review', request);
  }

  deleteAttraction(attractionId: number) {
    return this.http.delete(this.attractionUrl + '/' + attractionId);
  }

  getRecommendations(pageNr?: number, pageSize?: number, distance?: number | null, lat?: number, lon?: number): Observable<AttractionPagedResponse> {
    if (pageNr && pageSize) {
      return this.http.get<AttractionPagedResponse>(this.recommendationsUrl + '?pageNr=' + pageNr + '&pageSize=' + pageSize + '&distance=' + distance + '&lat=' + lat + '&lon=' + lon);
    } else {
      return this.http.get<AttractionPagedResponse>(this.recommendationsUrl);
    }
  }

  getUpdateAttractionData(attractionId: number): Observable<UpdateAttractionDataResponse> {
    return this.http.get<UpdateAttractionDataResponse>(this.updateAttractionDataUrl + '/' + attractionId);
  }

}
