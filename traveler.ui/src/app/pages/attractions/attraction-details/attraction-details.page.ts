import {Component, OnInit, ViewChild} from '@angular/core';

import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCol,
  IonContent,
  IonDatetime,
  IonDatetimeButton,
  IonFab,
  IonFabButton,
  IonGrid,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonItemDivider,
  IonLabel,
  IonModal,
  IonRow,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {ActivatedRoute} from "@angular/router";
import {AttractionDetailsResponse} from "./attraction-details-response";
import {GalleriaModule} from "primeng/galleria";
import {addIcons} from "ionicons";
import {
  bagHandle,
  bicycle,
  bus,
  calendar,
  card,
  cash,
  fastFood,
  football,
  informationCircle,
  man,
  pizza,
  walk,
  wifi,
  wine,
  woman
} from "ionicons/icons";
import {Tile as TileLayer, Vector as VectorLayer} from "ol/layer";
import OSM from "ol/source/OSM";
import {Vector} from "ol/source";
import {Feature} from "ol";
import {Point} from "ol/geom";
import {Icon, Style} from "ol/style";
import Map from "ol/Map";
import View from "ol/View";
import {AttractionReviewsComponent} from "./attraction-reviews/attraction-reviews.component";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {BookingsService} from "../../bookings/bookings.service";
import {ToastService} from "../../../shared/services/toast.service";


@Component({
  selector: 'app-attraction-details',
  templateUrl: './attraction-details.page.html',
  imports: [IonTitle, IonContent, IonToolbar, IonHeader, GalleriaModule, IonGrid, IonRow, IonCol, IonIcon, AttractionReviewsComponent,
    IonButton, IonItemDivider, IonFab, IonFabButton, IonModal, IonButtons, IonItem, IonDatetime, IonInput, IonDatetimeButton,
    IonLabel, ReactiveFormsModule, IonBackButton],
  styleUrls: ['./attraction-details.page.scss'],
})
export class AttractionDetailsPage implements OnInit {
  @ViewChild(IonModal) bookingModal!: IonModal;
  details: AttractionDetailsResponse | undefined;
  images: { itemImageSrc: string }[] = [];
  map: Map = new Map({});
  today: string = new Date().toISOString();
  bookingForm = new FormGroup({
    startDate: new FormControl(new Date().toISOString(), [Validators.required]),
    endDate: new FormControl(new Date().toISOString(), [Validators.required]),
    quantity: new FormControl(1, [Validators.required]),
  });

  constructor(private route: ActivatedRoute, private bookingService: BookingsService, private toastService: ToastService) {
    addIcons({
      wine,
      card,
      wifi,
      cash,
      bus,
      calendar,
      football,
      walk,
      bicycle,
      informationCircle,
      fastFood,
      bagHandle,
      man,
      woman,
      pizza
    });
  }

  ngOnInit() {
    this.route.data.subscribe(({details}) => {
      this.map = new Map({});
      this.details = details;
      this.details?.images.forEach(image => {
        this.images.push({itemImageSrc: 'data:image/jpg;base64,' + image.base64Data});
      });
      let lon = this.details?.address?.lon ? this.details.address.lon : -1;
      let lat = this.details?.address?.lat ? this.details.address.lat : -1;
      this.initMap(lon, lat);
    });
  }

  isBeforeEndDate = (dateString: string) => {
    const startDate = new Date(dateString);
    if (this.bookingForm.controls.endDate.value && this.bookingForm.controls.endDate.value > new Date().toISOString()) {
      const endDate = new Date(this.bookingForm.controls.endDate.value);
      return startDate < endDate;
    }
    return true;
  };

  initMap(lon: number, lat: number): void {
    const rasterLayer = new TileLayer({
      source: new OSM(),
    });
    var vectorSource = new Vector();
    const iconFeature = new Feature({
      geometry: new Point([lon, lat]),
      //order:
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


    var vectorLayer = new VectorLayer({
      //projection: 'EPSG:4326',
      source: vectorSource,
    });

    this.map = new Map({
      view: new View({
        projection: 'EPSG:4326',
        center: [lon, lat],
        zoom: 16,
      }),
      layers: [
        rasterLayer, vectorLayer
      ],
      target: 'ol-map-details'
    });
  }

  cancel() {
    this.bookingModal.dismiss(null, 'cancel');
  }

  bookAttraction() {
    if (this.bookingForm.valid) {
      this.bookingService.bookAttraction(Number(this.details?.id), {
        startDate: String(this.bookingForm.controls.startDate.value?.toString()),
        endDate: String(this.bookingForm.controls.endDate.value),
        quantity: Number(this.bookingForm.controls.quantity.value)
      }).subscribe({
          next: result => {
            this.toastService.presentToast(result.message, "success")
            this.bookingModal.dismiss(null);
          },
          error: err => {
            this.toastService.presentToast(err.toString(), "warning")
          }
        }
      )
    }
  }
}
