import { ResolveFn } from '@angular/router';
import {inject} from "@angular/core";
import {AttractionsService} from "../attractions/attractions.service";
import {BookingsService} from "./bookings.service";
import {BookingResponse} from "./booking-response";

export const bookingsResolver: ResolveFn<BookingResponse[]> = (route, state) => {
  const bookingsService = inject(BookingsService);
  return bookingsService.getMyBookings();
};
