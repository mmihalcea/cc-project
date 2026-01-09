import {Injectable} from '@angular/core';
import {BehaviorSubject} from "rxjs";
import {SearchAttractionsRequest} from "../../pages/attractions/search-attractions-request";

@Injectable({
  providedIn: 'root'
})
export class AttractionsFilterService {
  private  defaultFilters: SearchAttractionsRequest = {
    sortField: null,
    distance: 3000,
    attractionTypes: [],
    facilities: [],
    title: null
  }
  private _filtersSubject: BehaviorSubject<SearchAttractionsRequest> = new BehaviorSubject(this.defaultFilters);
  filtersChanged = this._filtersSubject.asObservable();


  constructor() {
  }


  updateFilteredAttractions( filters: SearchAttractionsRequest) {
    localStorage.setItem('attractionFilter', JSON.stringify(filters, this.withoutTitle));
    this._filtersSubject.next(filters);
  }

  getFiltersFromStorage(): SearchAttractionsRequest {
    if (localStorage.getItem('attractionFilter')) {
      return JSON.parse(String(localStorage.getItem('attractionFilter')));
    }
    return this.defaultFilters
  }

  private withoutTitle(key: string, value: string) {
    // Filtering out properties
    if (key === "title") {
      return undefined;
    }
    return value;
  }

}
