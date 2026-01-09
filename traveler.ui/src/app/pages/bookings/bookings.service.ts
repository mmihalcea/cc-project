import {Injectable} from '@angular/core';
import {environment} from "../../../environments/environment";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {BookingResponse} from "./booking-response";
import {ResponseMessage} from "../../core/auth/model/response-message";
import {BookingRequest} from "../attractions/attraction-details/booking-request";
import {BookingStatisticsResponse} from "../statistics/booking-statistics-response";

@Injectable({
  providedIn: 'root'
})
export class BookingsService {
  private readonly bookingUrl = environment.apiUrl + '/booking';
  private readonly myBookingsUrl = this.bookingUrl + '/my-bookings';
  private readonly bookingStatisticsUrl = this.bookingUrl + '/statistics';

  constructor(private http: HttpClient) {
  }

  getMyBookings(): Observable<BookingResponse[]> {
    return this.http.get<BookingResponse[]>(this.myBookingsUrl);
  }

  bookAttraction(attractionId: number, request: BookingRequest): Observable<ResponseMessage> {
    return this.http.post<ResponseMessage>(this.bookingUrl + '/' + attractionId, request);
  }

  getBookingStatistics(): Observable<BookingStatisticsResponse>{
    return this.http.get<BookingStatisticsResponse>(this.bookingStatisticsUrl);
  }
}
