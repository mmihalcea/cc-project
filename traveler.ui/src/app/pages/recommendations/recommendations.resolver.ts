import {ResolveFn} from '@angular/router';
import {AttractionPagedResponse} from "../attractions/attraction-paged-response";
import {inject} from "@angular/core";
import {AttractionsService} from "../attractions/attractions.service";
import {AttractionsFilterService} from "../../components/attractions-filter/attractions-filter.service";

export const recommendationsResolver: ResolveFn<AttractionPagedResponse> = (route, state) => {
  const attractionsService = inject(AttractionsService);
  const filterService = inject(AttractionsFilterService);
  let existingFilters = filterService.getFiltersFromStorage();
  return attractionsService.getRecommendations(0, 12, existingFilters.distance, existingFilters.lat, existingFilters.lon);
};
