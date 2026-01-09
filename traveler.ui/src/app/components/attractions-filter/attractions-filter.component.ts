import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {AttractionsFilterResponse} from "./attractions-filter-response";
import {IonCol, IonGrid, IonInput, IonRow, IonSelect, IonSelectOption} from "@ionic/angular/standalone";
import {CommonModule} from "@angular/common";
import {FormControl, FormGroup, ReactiveFormsModule} from "@angular/forms";
import {SortField} from "./sort-field-response";
import {AttractionsService} from "../../pages/attractions/attractions.service";
import {AttractionsFilterService} from "./attractions-filter.service";
import {SearchAttractionsRequest} from "../../pages/attractions/search-attractions-request";

@Component({
  selector: 'app-attractions-filter',
  templateUrl: './attractions-filter.component.html',
  styleUrls: ['./attractions-filter.component.scss'],
  imports: [
    CommonModule,
    IonGrid,
    IonRow,
    IonCol,
    IonSelect,
    IonSelectOption,
    IonInput,
    ReactiveFormsModule
  ]
})
export class AttractionsFilterComponent implements OnInit {

  @Input() attractionsFilter: AttractionsFilterResponse | undefined;
  @Output() filteredAttractions = new EventEmitter<SearchAttractionsRequest>();
  distanceOptions: number[] = [100, 500, 1000, 1500, 2000, 2500, 3000, 4000, 5000];

  filterForm = new FormGroup({
    title: new FormControl(''),
    distance: new FormControl<number>(this.distanceOptions[2]),
    attractionTypes: new FormControl<number[]>([]),
    facilities: new FormControl<number[]>([]),
    sortField: new FormControl<SortField>({field: 'id', order: 'asc'}),
  });

  constructor(private attractionsService: AttractionsService, private filterService: AttractionsFilterService) {
  }

  ngOnInit() {
    const attrTypesIds: number[] = this.attractionsFilter? this.attractionsFilter.attractionTypes.map(attr => attr.id) : [];
    const existingFilters = this.filterService.getFiltersFromStorage();
    this.filterForm = new FormGroup({
      title: new FormControl(''),
      distance: new FormControl<number>(existingFilters?.distance? existingFilters.distance : this.distanceOptions[2]),
      attractionTypes: new FormControl<number[]>(attrTypesIds, []),
      facilities: new FormControl<number[]>(existingFilters?.facilities? existingFilters.facilities: []),
      sortField: new FormControl<SortField>(existingFilters?.sortField? existingFilters.sortField : {field: 'id', order: 'asc'}),
    });
    this.doFilter(false);
  }

  doFilter(withUpdate?: boolean) {
    const request = {
      sortField: this.filterForm.controls.sortField.value,
      distance: this.filterForm.controls.distance.value,
      attractionTypes: this.filterForm.controls.attractionTypes.value,
      facilities: this.filterForm.controls.facilities.value,
      title: this.filterForm.controls.title.value
    }
    this.filterService.updateFilteredAttractions(request);
    if(withUpdate){
      this.filteredAttractions.next(request);
    }
  }

  filterText($event: CustomEvent) {
    if ($event.detail.value.length >= 3 || $event.detail.value.length === 0) {
      this.doFilter(true);
    }
  }

  compareSortFields(o1: SortField | null, o2: SortField | null): boolean {
    return o1 && o2 ? o1.field === o2.field && o1.order === o2.order : o1 === o2;
  }
}
