import {Component, OnInit} from '@angular/core';
import {
  IonButton,
  IonButtons,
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
import {ActivatedRoute} from "@angular/router";
import {BookingStatisticsResponse} from "./booking-statistics-response";
import {ChartModule} from "primeng/chart";
import {NgIf} from "@angular/common";
import {addIcons} from "ionicons";
import {menuOutline} from "ionicons/icons";

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.page.html',
  styleUrls: ['./statistics.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    ChartModule,
    NgIf,
    IonCol,
    IonButtons,
    IonMenuToggle,
    IonButton,
    IonIcon,
  ]
})
export class StatisticsPage implements OnInit {
  statistics: BookingStatisticsResponse | undefined;

  monthBarChartData = {};
  attractionBarChartData = {};
  attractionBookingData = {};
  attractionRevenueData = {};

  constructor(private route: ActivatedRoute) {
  }

  ngOnInit() {
    addIcons({menuOutline});
    this.route.data.subscribe(({stats}) => {
      this.statistics = stats;

      this.monthBarChartData = {
        labels: this.statistics?.statisticsPerMonth.map(stat => this.getMonthNameFromNumber(stat.month)),
        datasets: [
          {
            label: 'Incasari (RON)',
            data: this.statistics?.statisticsPerMonth.map(stat => stat.totalRevenue),
            backgroundColor: ['#42A5F5']
          }
        ]
      }

      this.attractionBarChartData = {
        labels: this.statistics?.statisticsPerMonth.map(stat => this.getMonthNameFromNumber(stat.month)),
        datasets: [
          {
            label: 'Rezervari',
            data: this.statistics?.statisticsPerMonth.map(stat => stat.bookings),
            backgroundColor: ['#f5b642']
          }
        ]
      }

      this.attractionBookingData = {
        labels: this.statistics?.statisticsPerAttraction.map(stat => stat.attractionName),
        datasets: [
          {
            label: 'Rezervari',
            data: this.statistics?.statisticsPerAttraction.map(stat => stat.bookings),
          }
        ]
      }

      this.attractionRevenueData = {
        labels: this.statistics?.statisticsPerAttraction.map(stat => stat.attractionName),
        datasets: [
          {
            label: 'Incasari (RON)',
            data: this.statistics?.statisticsPerAttraction.map(stat => stat.revenue),
          }
        ]
      }

    });
  }


  getMonthNameFromNumber(monthNumber: number) {
    switch (monthNumber) {
      case 1: return 'Ianuarie';
      case 2: return 'Februarie';
      case 3: return 'Martie';
      case 4: return 'Aprilie';
      case 5: return 'Mai';
      case 6: return 'Iunie';
      case 7: return 'Iulie';
      case 8: return 'August';
      case 9: return 'Septembrie';
      case 10: return 'Octombrie';
      case 11: return 'Noiembrie';
      case 12: return 'Decembrie';
      default: return '';
    }
  }

}
