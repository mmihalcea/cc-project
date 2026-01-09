import {Routes} from '@angular/router';
import {AttractionDetailsPage} from "./attraction-details/attraction-details.page";
import {attractionDetailsResolver} from "./attraction-details/attraction-details.resolver";
import {attractionsFilterResolver} from "../../components/attractions-filter/attractions-filter.resolver";
import {AttractionsPage} from "./attractions.page";

export const ATTRACTION_ROUTES: Routes = [
  {
    path: '',
    component: AttractionsPage,
    resolve: {filters: attractionsFilterResolver}
  },
  {
    path: ':attractionId',
    component: AttractionDetailsPage,
    resolve: {details: attractionDetailsResolver},
  }

];
