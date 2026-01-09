import {Component} from '@angular/core';
import {Router, RouterModule} from "@angular/router";
import {CommonModule} from "@angular/common";
import {addIcons} from "ionicons";
import {
  addOutline,
  bookmarksOutline,
  bookmarksSharp,
  closeOutline,
  closeSharp,
  homeOutline,
  homeSharp,
  logOutOutline,
  logOutSharp,
  mapOutline,
  mapSharp,
  starOutline,
  starSharp,
  statsChartOutline,
  statsChartSharp
} from "ionicons/icons";
import {
  IonApp,
  IonButton,
  IonCol,
  IonContent,
  IonGrid,
  IonIcon,
  IonItem,
  IonItemDivider,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle,
  IonRouterOutlet,
  IonRow,
  IonSplitPane
} from "@ionic/angular/standalone";
import {environment} from "../environments/environment";
import {Capacitor} from "@capacitor/core";
import {initializeApp} from "firebase/app";
import {TokenStorageService} from "./core/auth/token-storage.service";
import {Role} from "./utils/role";
import {PushNotifications} from "@capacitor/push-notifications";

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [CommonModule, IonApp, IonSplitPane, IonMenu, IonContent, IonIcon, IonList, IonItem, IonMenuToggle, IonLabel, RouterModule, IonRouterOutlet, IonButton, IonGrid, IonRow, IonCol, IonItemDivider],
  styleUrls: ['app.component.scss'],
})
export class AppComponent {

  public appPages = this.getInitialPages();
  username: string = '';

  constructor(private router: Router, private tokenStorageService: TokenStorageService) {
    this.tokenStorageService.authorities$.subscribe(authorities => {
      this.populateAppPages(authorities);
    })
    const authorities = this.tokenStorageService.getAuthorities();
    this.populateAppPages(authorities);

    this.tokenStorageService.username$.subscribe(username => {
      this.username = username;
    });

    addIcons({
      homeOutline,
      homeSharp,
      mapOutline,
      mapSharp,
      bookmarksOutline,
      addOutline,
      bookmarksSharp,
      logOutSharp,
      logOutOutline,
      starOutline,
      starSharp,
      statsChartOutline,
      statsChartSharp,
      closeOutline,
      closeSharp,
    });
    this.initializeFirebase();
    if (Capacitor.isPluginAvailable('PushNotifications')) {
      PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
        const data = notification.notification.data;

        if (data?.attractionId) {
          this.router.navigateByUrl('/attractions/' + data.attractionId);
        } else {
          // fallback route
          this.router.navigateByUrl('/attractions');
        }
      });
    }


    if (!environment.production) {
      const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
          if (mutation.type === 'attributes' && mutation.attributeName === 'aria-hidden') {
            let target = mutation.target as HTMLElement;
            target.removeAttribute('aria-hidden')
          }
        })
        document.querySelectorAll('[aria-hidden]').forEach(el => {
          el.removeAttribute('aria-hidden')
        })
      })

      observer.observe(document.body, {
        attributes: true,
        childList: true,
        subtree: true,
        attributeFilter: ['aria-hidden']
      })
    }
  }

  logout() {
    this.tokenStorageService.logout();
  }

  isMenuDisabled(): boolean {
    return this.router.url.includes('/login') || this.router.url.includes('/register');

  }

  public async initializeFirebase(): Promise<void> {
    if (Capacitor.isNativePlatform()) {
      return;
    }
    initializeApp(environment.firebaseConfig);
  }

  private getInitialPages() {
    return [
      // {title: '', url: '', icon: 'arrow-back'},
      {title: 'Acasa', url: '/attractions', icon: 'home'},
      {title: 'Harta', url: '/map', icon: 'map'},
    ]
  }

  private populateAppPages(authorities: string[]) {
    this.appPages = this.getInitialPages();
    if (authorities.includes(Role.USER) || authorities.includes(Role.OWNER)) {
      const bookingsPage = {title: 'Rezervari', url: '/bookings', icon: 'bookmarks'};
      const statisticsPage = {title: 'Statistici', url: '/statistics', icon: 'stats-chart'};
      const recommendationsPage = {title: 'Recomandari', url: '/recommendations', icon: 'star'};

      if (this.appPages.findIndex((item) => item.title === bookingsPage.title) === -1) {
        this.appPages.push(bookingsPage);
      }
      if (authorities.includes(Role.OWNER)) {
        if (this.appPages.findIndex((item) => item.title === statisticsPage.title) === -1) {
          this.appPages.push(statisticsPage);
        }
      }
      if (authorities.includes(Role.USER)) {
        if (this.appPages.findIndex((item) => item.title === recommendationsPage.title) === -1) {
          this.appPages.push(recommendationsPage);
        }
      }
    }
  }
}
