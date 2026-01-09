export interface NominatimAddressSearchResponse {
  address: NominatimAddressDetails;
  display_name: string;
  lat: string;
  lon: string;

}

interface NominatimAddressDetails{
  country: string;
  country_code: string;
  postcode: string;
  road: string;
  house_number: string;
  city: string;
}
