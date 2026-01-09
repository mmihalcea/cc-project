import {ResolveFn} from '@angular/router';
import {AttractionsFilterResponse} from "./attractions-filter-response";
import {inject} from "@angular/core";
import {AttractionsService} from "../../pages/attractions/attractions.service";

export const attractionsFilterResolver: ResolveFn<AttractionsFilterResponse> = (route, state) => {
  const attractionsService = inject(AttractionsService);
  return attractionsService.getAttractionsFilters();
};
