import {Component, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {AuthService} from "../../core/auth/auth.service";
import {TokenStorageService} from "../../core/auth/token-storage.service";
import {AuthLoginInfo} from "../../core/auth/model/login-info";
import {ActivatedRoute, Router} from "@angular/router";
import {ToastService} from "../../shared/services/toast.service";
import {CommonModule} from "@angular/common";
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonModal,
  IonNote,
  IonRow,
  IonText,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonNote, IonText, IonButton, IonButtons, IonHeader, IonModal, IonTitle, IonToolbar],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  @ViewChild(IonModal) forgotPasswordModal!: IonModal;
  loginForm: FormGroup;
  redirectUrl: string | undefined;

  forgotPwdForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  constructor(private formBuilder: FormBuilder, private route: ActivatedRoute,
              private authService: AuthService, private tokenStorage: TokenStorageService,
              private router: Router, private toastService: ToastService) {
    this.loginForm = this.formBuilder.group({});
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
    this.redirectUrl = this.route.snapshot.queryParams['returnUrl'] || undefined;
  }

  onLogin() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email;
      const password = this.loginForm.value.password;

      let loginInfo = new AuthLoginInfo(email, password);
      // Navigate to the home page after successful login
      this.authService.login(loginInfo).subscribe({
        next: response => {
          this.tokenStorage.saveToken(response.token);
          this.tokenStorage.saveAuthorities(response.authorities);
          this.tokenStorage.saveUsername(response.username);
          if (this.redirectUrl) {
            this.router.navigateByUrl(this.redirectUrl, {replaceUrl: true});
          } else {
            this.router.navigate(['/attractions']);
          }
        },
        error: error => {
          this.toastService.presentToast('Autentificare nereusita!', 'warning');
        }
      })
    }
  }


  onRegisterClicked() {
    this.router.navigate(['/register']);
  }

  cancel() {
    this.forgotPasswordModal.dismiss(null, 'cancel');
  }

  sendForgotPwdMail() {
    if (this.forgotPwdForm.valid && this.forgotPwdForm.value?.email) {
      this.authService.forgotPassword(this.forgotPwdForm.value.email).subscribe({
        next: response => {
          this.toastService.presentToast('Email resetare parola trimis!', 'success');
          this.forgotPasswordModal.dismiss(null);
        },
        error: error => { this.toastService.presentToast('Problema la trimiterea e-mailului de resetare parola', 'warning');}
      })
    }
  }
}
