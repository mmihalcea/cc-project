import {Component, OnInit} from '@angular/core';
import {CommonModule} from "@angular/common";
import {Paginator, PaginatorState} from "primeng/paginator";
import {Rating} from "primeng/rating";
import {Role} from "../../utils/role";
import {ActivatedRoute, RouterLink} from "@angular/router";
import {AttractionPagedResponse} from "../attractions/attraction-paged-response";
import {AttractionsService} from "../attractions/attractions.service";
import {FormsModule} from "@angular/forms";
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonMenuToggle,
  IonRow,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {menuOutline} from "ionicons/icons";

@Component({
  selector: 'app-recommendations',
  templateUrl: './recommendations.page.html',
  styleUrls: ['./recommendations.page.scss'],
  imports: [CommonModule, Paginator, Rating, RouterLink, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonGrid,
    IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonButtons, IonIcon, IonMenuToggle],
})
export class RecommendationsPage implements OnInit {
  attractions: AttractionPagedResponse | undefined;
  protected readonly Role = Role;

  constructor(private attractionService: AttractionsService, private route: ActivatedRoute) {
  }

  ngOnInit() {
    addIcons({menuOutline});
    this.route.data.subscribe(({recommendations}) => {
      this.attractions = recommendations;
    });
  }

  pageUpdated($event: PaginatorState) {
    this.attractionService.getRecommendations(Number($event.page), $event.rows).subscribe({
      next: data => {
        this.attractions = data;
      },
    })
  }
}
