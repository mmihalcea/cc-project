import {Component, OnInit} from '@angular/core';
import {BookingResponse} from "./booking-response";
import {ActivatedRoute} from "@angular/router";
import {DatePipe, NgForOf, NgIf} from "@angular/common";
import {addIcons} from "ionicons";
import {menuOutline} from "ionicons/icons";
import {
  IonAvatar,
  IonButton,
  IonButtons,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenuToggle,
  IonRow,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {DomSanitizer} from "@angular/platform-browser";

@Component({
  selector: 'app-bookings',
  templateUrl: './bookings.page.html',
  imports: [NgIf, NgForOf, DatePipe, IonHeader, IonToolbar, IonButtons, IonMenuToggle, IonButton, IonIcon, IonTitle, IonContent, IonList, IonItem, IonAvatar, IonGrid, IonRow, IonCol, IonLabel],
  styleUrls: ['./bookings.page.scss'],
})
export class BookingsPage implements OnInit {

  bookings: BookingResponse[] | undefined;

  constructor(private route: ActivatedRoute, private dms: DomSanitizer) {
  }

  ngOnInit() {
    this.route.data.subscribe(({bookings}) => {
      this.bookings = bookings;
    });

    addIcons({menuOutline})
  }

  getBase64String(b64: string) {
    return this.dms.bypassSecurityTrustUrl("data:image/jpeg;base64," + b64);
  }

}
