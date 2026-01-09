import {Component, Input, OnInit} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {NominatimAddressSearchResponse} from "../../../../utils/nominatim-address-search-response";
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonIcon,
  IonInput,
  IonItem,
  IonList,
  IonSearchbar,
  IonSelect,
  IonSelectOption
} from "@ionic/angular/standalone";
import {AttractionsService} from "../../attractions.service";
import {CountyResponse} from "../../../../shared/models/county-response";
import {CommonModule} from "@angular/common";
import {addIcons} from "ionicons";
import {trashOutline} from "ionicons/icons";

@Component({
  selector: 'app-address-search',
  templateUrl: './address-search.component.html',
  styleUrls: ['./address-search.component.scss'],
  imports: [
    CommonModule,
    IonItem,
    IonSelect,
    IonSelectOption,
    IonSearchbar,
    IonList,
    IonCard,
    IonCardContent,
    IonButton,
    IonIcon,
    IonInput,
    ReactiveFormsModule
  ]
})
export class AddressSearchComponent implements OnInit {

  @Input() counties: CountyResponse[] | undefined;

  @Input() addressForm = new FormGroup({
    county: new FormControl(-1, Validators.required),
    city: new FormControl('', Validators.required),
    street: new FormControl('', Validators.required),
    streetNumber: new FormControl('', Validators.required),
    postCode: new FormControl('', Validators.required),
    lat: new FormControl('', Validators.required),
    lon: new FormControl('', Validators.required),
  })

  foundAddresses = new Array<NominatimAddressSearchResponse>();
  selectedAddress: NominatimAddressSearchResponse | undefined

  constructor(private attractionsService: AttractionsService) {
    addIcons({trashOutline});
  }

  ngOnInit() {
  }

  selectAddress(address: NominatimAddressSearchResponse) {
    this.selectedAddress = address;
    this.addressForm.controls['street'].setValue(address.address.road);
    this.addressForm.controls['city'].setValue(address.address.city);
    this.addressForm.controls['postCode'].setValue(address.address.postcode);
    this.addressForm.controls['streetNumber'].setValue(address.address.house_number);
    this.addressForm.controls['lat'].setValue(address.lat);
    this.addressForm.controls['lon'].setValue(address.lon);
  }

  clearSearchedAddress() {
    this.foundAddresses = [];
    this.backToAddressResults();
  }

  backToAddressResults() {
    this.selectedAddress = undefined;
    this.addressForm.controls['street'].reset();
    this.addressForm.controls['city'].reset();
    this.addressForm.controls['postCode'].reset();
    this.addressForm.controls['streetNumber'].reset();
    this.addressForm.controls['lat'].reset();
    this.addressForm.controls['lon'].reset();
  }

  searchStreet(street: string | null | undefined) {
    const countyString = this.counties?.filter(county => county.id == this.addressForm.value.county)[0].name;
    this.attractionsService.searchAddress(String(street), String(countyString)).subscribe(response => this.foundAddresses = response)
  }

}
