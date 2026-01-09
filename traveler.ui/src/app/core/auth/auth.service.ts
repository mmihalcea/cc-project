import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

import {environment} from "../../../environments/environment";
import {AuthLoginInfo} from "./model/login-info";
import {JwtResponse} from "./model/jwt-response";
import {ResponseMessage} from "./model/response-message";
import {RegisterRequest} from "../../pages/register/register-request";
import {IdNameResponse} from "../../shared/models/id-name-response";
import {RegisterDataResponse} from "../../pages/register/register-data-response";


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly loginUrl = environment.apiUrl + '/auth/login';
  private readonly registerUrl = environment.apiUrl + '/auth/register';
  private readonly registerDataUrl = environment.apiUrl + '/auth/register-data';
  private readonly forgotPasswordUrl = environment.apiUrl + '/auth/forgot-password';
  private readonly updateDeviceTokenUrl = environment.apiUrl + '/auth/update-device-token';


  constructor(private http: HttpClient) {
  }

  login(credentials: AuthLoginInfo): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(this.loginUrl, credentials);
  }

  forgotPassword(email: string): Observable<ResponseMessage> {
    return this.http.get<ResponseMessage>(this.forgotPasswordUrl + '?email=' + email);
  }

  register(info: RegisterRequest): Observable<ResponseMessage> {
    return this.http.post<ResponseMessage>(this.registerUrl, info);
  }

  getRegisterData(): Observable<RegisterDataResponse>{
    return this.http.get<RegisterDataResponse>(this.registerDataUrl);
  }

  updateDeviceToken(token: String): Observable<void> {
    return this.http.post<void>(this.updateDeviceTokenUrl, token);
  }

}
