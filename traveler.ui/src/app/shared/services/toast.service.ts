import {Injectable} from '@angular/core';
import {ToastController} from "@ionic/angular";
import {Router} from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  constructor(private toastController: ToastController, private router: Router) { }


  async presentToast(message: string, type: 'warning' | 'info' | 'success', duration?:number, button?: [string, string]) {
    let cssClass = '';
    let toastDuration = duration || 3000;
    switch (type) {
      case 'warning': cssClass = 'warning-toast'; break
      case 'success': cssClass = 'success-toast'; break
    }

    let toast = await this.toastController.create({
      message:message,
      duration: toastDuration,
      position: 'bottom',
      cssClass: cssClass,
    });

    if(button){
      toast = await this.toastController.create({
        message:message,
        duration: toastDuration,
        position: 'bottom',
        cssClass: cssClass,
        buttons: [{
          text: button[0],
          handler: () => {this.router.navigate([button[1]])}
        }]
      });
    }

    await toast.present();
  }
}
