import {ResolveFn} from '@angular/router';
import {IdNameResponse} from "../../shared/models/id-name-response";
import {inject} from "@angular/core";
import {AuthService} from "../../core/auth/auth.service";
import {RegisterDataResponse} from "./register-data-response";

export const registerResolver: ResolveFn<RegisterDataResponse> = (route, state) => {
  const authService = inject(AuthService);
  return authService.getRegisterData();
};
