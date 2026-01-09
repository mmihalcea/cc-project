import {Component, OnInit} from '@angular/core';
import Map from 'ol/Map';
import View from 'ol/View';
import {Tile as TileLayer, Vector as VectorLayer} from 'ol/layer';
import OSM from 'ol/source/OSM';
import {Geolocation} from "@capacitor/geolocation";
import {Circle, Point} from "ol/geom";
import {getPointResolution} from "ol/proj";
import {Vector} from "ol/source";
import {Feature, Overlay} from "ol";
import {AttractionsService} from "../attractions/attractions.service";
import {AttractionResponse} from "../attractions/attraction-paged-response";
import {Fill, Icon, Style} from "ol/style";
import {AttractionsFilterService} from "../../components/attractions-filter/attractions-filter.service";
import {SearchAttractionsRequest} from "../attractions/search-attractions-request";
import CircleStyle from "ol/style/Circle";
import {RouterLink} from "@angular/router";
import {CommonModule} from "@angular/common";
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonIcon,
  IonMenuToggle,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {menuOutline} from "ionicons/icons";

@Component({
  selector: 'app-map',
  templateUrl: './map.page.html',
  imports: [RouterLink, CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle,
    IonCardContent, IonButton, IonButtons, IonIcon, IonMenuToggle],
  styleUrls: ['./map.page.scss'],
})
export class MapPage implements OnInit {
  map: Map | undefined = undefined;
  popupData: { title: string; id: string, image: string, price: string} | null = null;
  popupOverlay!: Overlay;

  constructor(private attractionsService: AttractionsService, private filterService: AttractionsFilterService) {
  }

  ngOnInit() {
    addIcons({menuOutline});
    const existingFilters = this.filterService.getFiltersFromStorage();
    this.initWithFilters(existingFilters);

    this.filterService.filtersChanged.subscribe(filters => {
      this.initWithFilters(filters);
    })
  }

  initMap(lon: number, lat: number, features: AttractionResponse[], hasLocationEnabled: boolean, distance?: number): void {
    const rasterLayer = new TileLayer({
      source: new OSM(),
    });
    const vectorSource = new Vector();
    if (hasLocationEnabled) {
      vectorSource.addFeature(new Feature(this.getCircleFeature(lon, lat, Number(distance))));
      vectorSource.addFeature(this.getMarkerFeature(lon,lat));
    }

    features.forEach(feature => {
      if (feature.lon && feature.lat) {
        const iconFeature = new Feature({
          geometry: new Point([feature.lon, feature.lat]),
          id: feature.id,
          title: feature.title,
          image: feature.image,
          price: feature.price + (feature.priceUnit? ' / ' + feature.priceUnit.name : '')
        });
        const iconStyle = new Style({
          image: new Icon({
            color: 'rgba(69, 116, 255, .5)',
            src: 'assets/icon/marker.svg',
            scale: 0.2
          }),
        });

        iconFeature.setStyle(iconStyle);
        vectorSource.addFeature(iconFeature);
      }
    })

    const vectorLayer = new VectorLayer({
      //projection: 'EPSG:4326',
      source: vectorSource,
    });

    if(this.map){
      this.map.setView( new View({
        projection: 'EPSG:4326',
        center: [lon, lat],
        zoom: hasLocationEnabled ? 16 : 8,
      }));
      this.map.setLayers([rasterLayer, vectorLayer]);
    }else{
      this.map = new Map({
        view: new View({
          projection: 'EPSG:4326',
          center: [lon, lat],
          zoom: hasLocationEnabled ? 16 : 8,
        }),
        layers: [
          rasterLayer, vectorLayer
        ],
        target: 'ol-map'
      });
    }


    const container = document.getElementById('popup')!;
    this.popupOverlay = new Overlay({
      element: container,
      autoPan: {
        animation: {
          duration: 250,
        },
      },
    });

    this.map.addOverlay(this.popupOverlay);

    // Handle click on map
    this.map.on('singleclick', (evt) => {
      const feature = this.map?.forEachFeatureAtPixel(evt.pixel, (f) => f);
      if (feature) {
        const geometry = feature.getGeometry();
        if (geometry instanceof Point) {
          const coordinates = geometry.getCoordinates();

          const id = feature.get('id');
          const title = feature.get('title');
          const image = feature.get('image');
          const price = feature.get('price');

          this.popupData = { id, title, image, price };
          this.popupOverlay.setPosition(coordinates);
        }
      } else {
        this.popupData = null;
        this.popupOverlay.setPosition(undefined);
      }
    });


    this.map.on('pointermove', (evt) => {
      const pixel = this.map?.getEventPixel(evt.originalEvent);
      if(pixel && this.map){
        const hit = this.map?.hasFeatureAtPixel(pixel);
        this.map.getTargetElement().style.cursor = hit ? 'pointer' : '';
      }

    });

  }

  closePopup($event: Event) {
    this.popupData = null;
    $event.preventDefault();
    this.popupOverlay.setPosition(undefined);
  }

  getCircleFeature(lon: number, lat: number, radius: number): Circle {
    return new Circle(
      [lon, lat],
      radius / getPointResolution('EPSG:4326', 1, [lon, lat], 'm'),
    )
  }

  getMarkerFeature(lon: number, lat: number) {
    // Create the feature (marker)
    const marker = new Feature({
      geometry: new Point([lon, lat]), // [lon, lat] in map projection (e.g., EPSG:3857)
    });

// Style: red circle with radius 10
    const redCircleStyle = new Style({
      image: new CircleStyle({
        radius: 8,
        fill: new Fill({color: 'rgba(39, 131, 245, 0.8)'}),

      }),
    });

    marker.setStyle(redCircleStyle);
    return marker;
  }

  private initWithFilters(existingFilters: SearchAttractionsRequest) {
    Geolocation.getCurrentPosition({enableHighAccuracy: true}).then(res => {
      existingFilters.lat = res.coords.latitude;
      existingFilters.lon = res.coords.longitude;
      this.attractionsService.searchAttraction(existingFilters).subscribe(attractionData => {
        this.initMap(res.coords.longitude, res.coords.latitude, attractionData.content, true, Number(existingFilters.distance));
      })
    }).catch(err => {
      this.attractionsService.searchAttraction(existingFilters).subscribe(attractionData => {
        this.initMap(24.9668, 45.9432, attractionData.content, false);
      })
    })
  }

  protected readonly close = close;
}
