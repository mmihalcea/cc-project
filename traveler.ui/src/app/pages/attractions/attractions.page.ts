import {Component, OnInit} from '@angular/core';
import {ModalController, ViewWillEnter} from "@ionic/angular";
import {AddAttractionDialogComponent} from "./add-attraction-dialog/add-attraction-dialog.component";
import {AttractionsService} from "./attractions.service";
import {Geolocation} from '@capacitor/geolocation';
import {AttractionPagedResponse} from "./attraction-paged-response";
import {CommonModule} from "@angular/common";
import {AttractionsFilterComponent} from "../../components/attractions-filter/attractions-filter.component";
import {ActivatedRoute, RouterLink} from "@angular/router";
import {AttractionsFilterResponse} from "../../components/attractions-filter/attractions-filter-response";
import {Paginator, PaginatorState} from "primeng/paginator";
import {Rating} from "primeng/rating";
import {FormsModule} from "@angular/forms";
import {AttractionsFilterService} from "../../components/attractions-filter/attractions-filter.service";
import {SearchAttractionsRequest} from "./search-attractions-request";
import {FirebaseMessaging, GetTokenOptions} from "@capacitor-firebase/messaging";
import {Capacitor} from "@capacitor/core";
import {environment} from "../../../environments/environment";
import {SearchAttractionsRequestPaged} from "./search-attractions-request-paged";
import {TokenStorageService} from "../../core/auth/token-storage.service";
import {AuthService} from "../../core/auth/auth.service";
import {Role} from "../../utils/role";
import {addIcons} from "ionicons";
import {createOutline, menuOutline, trashOutline} from "ionicons/icons";
import {ToastService} from "../../shared/services/toast.service";
import {
  IonAlert,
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
  IonItemDivider,
  IonMenuToggle,
  IonRow,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {DomSanitizer} from "@angular/platform-browser";

@Component({
  selector: 'app-attractions',
  templateUrl: './attractions.page.html',
  providers: [ModalController],
  imports: [CommonModule, AttractionsFilterComponent, RouterLink, Paginator, Rating, FormsModule, IonHeader, IonToolbar,
    IonButtons, IonMenuToggle, IonButton, IonIcon, IonTitle, IonContent, IonItemDivider, IonGrid, IonRow, IonCol, IonCard,
    IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonAlert],
  styleUrls: ['./attractions.page.scss'],
})
export class AttractionsPage implements OnInit, ViewWillEnter {

  attractions: AttractionPagedResponse | undefined;
  filters: AttractionsFilterResponse | undefined;
  isAlertOpen = false;
  attractionIdToRemove = -1;
  public alertButtons = [
    {
      text: 'Anulare',
      role: 'cancel',
      handler: () => {
        this.isAlertOpen = false;
        this.attractionIdToRemove = -1;
      },
    },
    {
      text: 'OK',
      role: 'confirm',
      handler: () => {
        if (this.attractionIdToRemove != -1) {
          this.attractionsService.deleteAttraction(this.attractionIdToRemove).subscribe({
            next: data => {
              let existingFilters = this.filterService.getFiltersFromStorage();
              this.toastService.presentToast("Atractie stearsa!", "success")
              this.searchWithFilters(existingFilters);
            },
            error: err => {
              this.toastService.presentToast("Eroare la stergerea atractiei", "warning")
            }
          })

        }
        this.isAlertOpen = false;
        this.attractionIdToRemove = -1;
      },
    },
  ];
  protected readonly Role = Role;

  constructor(private modalCtrl: ModalController, private attractionsService: AttractionsService, private route: ActivatedRoute,
              private filterService: AttractionsFilterService, public tokenStorageService: TokenStorageService, private authService: AuthService,
              private toastService: ToastService, private dms: DomSanitizer) {

    addIcons({trashOutline, createOutline, menuOutline});
  }

  ionViewWillEnter(): void {
       if(this.attractions?.totalElements == 0){
         let existingFilters = this.filterService.getFiltersFromStorage();
         this.searchWithFilters(existingFilters);
       }
    }

  private registerMessaging() {
        FirebaseMessaging.requestPermissions().then(result => {
          FirebaseMessaging.addListener("notificationReceived", (event) => {
            console.log("notificationReceived: ", {event});
            // @ts-ignore
            this.toastService.presentToast(event.notification.title + ' : ' + event.notification.body, 'info', 5000, ['Detalii', '/attractions/' + event.notification.data?.attractionId])
          });
          FirebaseMessaging.addListener("notificationActionPerformed", (event) => {
            console.log("notificationActionPerformed: ", {event});
          });
          if (Capacitor.getPlatform() === "web") {
            navigator.serviceWorker.addEventListener("message", (event: any) => {
              console.log("serviceWorker message: ", {event});
              const notification = new Notification(event.data.notification.title, {
                body: event.data.notification.body,
              });
              notification.onclick = (event) => {
                console.log("notification clicked: ", {event});
              };
            });
          }
          if (this.tokenStorageService.getFirebaseToken() === null) {
            this.getToken().then(token => {
              this.tokenStorageService.saveFirebaseToken(token);
              this.authService.updateDeviceToken(token).subscribe(result => {
              })
            });
          }
        });

  }

  getBase64String(b64: string) {
    return this.dms.bypassSecurityTrustUrl("data:image/jpeg;base64," + b64);
  }

  public async getToken(): Promise<string> {
    const options: GetTokenOptions = {
      vapidKey: environment.firebaseConfig.vapidKey,
    };
    if (Capacitor.getPlatform() === "web") {
      options.serviceWorkerRegistration =
        await navigator.serviceWorker.register("firebase-messaging-sw.js");
    }
    const {token} = await FirebaseMessaging.getToken(options);
    return token;
  }

  ngOnInit() {
    this.registerMessaging();
    this.route.data.subscribe(({filters}) => {
      this.filters = filters;
    })

    let existingFilters = this.filterService.getFiltersFromStorage();

    Geolocation.checkPermissions().then(result => {
      if (result) {
        this.searchWithFilters(existingFilters);
      }
    }, err => {
      this.searchWithFilters(existingFilters)
    })
  }

  async openAttractionModal(type: 'add' | 'update', attractionId?: number, event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    const attrUpdateModal = await this.modalCtrl.create({
      component: AddAttractionDialogComponent,
      componentProps: {type: type, attractionId: attractionId},
    });
    attrUpdateModal.present();

    const {data, role} = await attrUpdateModal.onWillDismiss();

    if (role === 'confirm') {
      let existingFilters = this.filterService.getFiltersFromStorage();
      this.searchWithFilters(existingFilters);
    }
  }

  updateResults($event: SearchAttractionsRequest) {
    this.searchWithFilters($event);
  }

  pageUpdated($event: PaginatorState) {
    this.searchWithFilters({
      ...this.filterService.getFiltersFromStorage(),
      pageNr: Number($event.page),
      pageSize: $event.rows
    });
  }

  openAlert(event: Event, attractionId: number) {
    this.isAlertOpen = true
    this.attractionIdToRemove = attractionId;
    event.preventDefault();
    event.stopPropagation();
  }

  private searchWithFilters(existingFilters: SearchAttractionsRequest | SearchAttractionsRequestPaged) {
    Geolocation.getCurrentPosition().then(res => {
      existingFilters.lat = res.coords.latitude;
      existingFilters.lon = res.coords.longitude;
      this.attractionsService.searchAttraction(existingFilters).subscribe({
        next: data => {
          this.attractions = data;
        },
      })
    }).catch(err => {
      this.attractionsService.searchAttraction(existingFilters).subscribe({
        next: data => {
          this.attractions = data;
        },
      })
    });
  }
}
