import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {NavController} from "@ionic/angular";
import {AuthService} from "../../core/auth/auth.service";
import {ActivatedRoute, Router} from "@angular/router";
import {RegisterRequest} from "./register-request";
import {ToastService} from "../../shared/services/toast.service";
import {CommonModule} from "@angular/common";
import {IdNameResponse} from "../../shared/models/id-name-response";
import {CountyResponse} from "../../shared/models/county-response";
import {AddressSearchComponent} from "../attractions/add-attraction-dialog/address-search/address-search.component";
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCol,
  IonContent,
  IonGrid,
  IonInput,
  IonItem,
  IonLabel,
  IonNote,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonText
} from "@ionic/angular/standalone";

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  imports: [CommonModule, ReactiveFormsModule, AddressSearchComponent, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonNote, IonText, IonSelect, IonSelectOption, IonButton],
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage implements OnInit {

  registerRoles: IdNameResponse[] = [];
  counties: CountyResponse[] = [];
  registerForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    fullName: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: [3, [Validators.required]],
    address: new FormGroup({
      county: new FormControl(-1, Validators.required),
      city: new FormControl('', Validators.required),
      street: new FormControl('', Validators.required),
      streetNumber: new FormControl('', Validators.required),
      postCode: new FormControl('', Validators.required),
      lat: new FormControl('', Validators.required),
      lon: new FormControl('', Validators.required),
    })
  });

  constructor(private formBuilder: FormBuilder, private navCtrl: NavController,
              private authService: AuthService, private router: Router,
              private toastService: ToastService, private route: ActivatedRoute) {
  }

  get email() {
    return this.registerForm.get('email');
  }

  get password() {
    return this.registerForm.get('password');
  }

  get fullName() {
    return this.registerForm.get('fullName');
  }

  ngOnInit() {

    this.route.data.subscribe(({details}) => {
      this.registerRoles = details.roles;
      this.counties = details.counties;
    });
  }

  onRegister() {
    if (this.registerForm.valid) {
      const email =  String(this.registerForm.value.email);
      const password = String(this.registerForm.value.password);
      const fullName = String(this.registerForm.value.fullName);
      const roleId = Number(this.registerForm.value.role);

      let registerInfo: RegisterRequest = {
        fullName: fullName,
        email: email,
        password: password,
        roleId: roleId,
        address: {
          county: Number(this.registerForm.value.address?.county),
          lat: String(this.registerForm.value.address?.lat),
          lon: String(this.registerForm.value.address?.lon),
          city: String(this.registerForm.value.address?.city),
          street: String(this.registerForm.value.address?.street),
          streetNumber: String(this.registerForm.value.address?.streetNumber),
          postCode: String(this.registerForm.value.address?.postCode)
        }
      }
      // Navigate to the home page after successful login

      this.authService.register(registerInfo).subscribe({
        next: value => {
          this.router.navigate(['/login']);
          this.toastService.presentToast("Inregistrare cu success! Va rugam sa va autentificati.", 'success');
        },
        error: error => {
          this.toastService.presentToast(error.error.message, 'warning');
        }
      });


    }
  }

  onLoginClicked() {
    this.router.navigate(['/login']);
  }

}
