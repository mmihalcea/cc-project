import {ResolveFn} from '@angular/router';
import {AttractionDetailsResponse} from "./attraction-details-response";
import {inject} from "@angular/core";
import {AttractionsService} from "../attractions.service";

export const attractionDetailsResolver: ResolveFn<AttractionDetailsResponse> = (route, state) => {
    const attractionService = inject(AttractionsService);
    return attractionService.getAttractionDetails(route.paramMap.get('attractionId')!);
};
