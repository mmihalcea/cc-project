import {ResolveFn} from '@angular/router';
import {inject} from "@angular/core";
import {BookingsService} from "../bookings/bookings.service";
import {BookingStatisticsResponse} from "./booking-statistics-response";

export const statisticsResolver: ResolveFn<BookingStatisticsResponse> = (route, state) => {
  const bookingStatistics = inject(BookingsService);
  return bookingStatistics.getBookingStatistics();
};
