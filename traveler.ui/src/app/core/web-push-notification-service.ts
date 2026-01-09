import {Capacitor} from "@capacitor/core";
import firebase from "firebase/compat";
import initializeApp = firebase.initializeApp;
import {environment} from "../../environments/environment";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class WebPushNotificationService {
  public async initializeFirebase(): Promise<void> {
    if (Capacitor.isNativePlatform()) {
      return;
    }
    initializeApp(environment.firebaseConfig);
  }

}
