import { HttpInterceptorFn } from '@angular/common/http';
import {TokenStorageService} from "./auth/token-storage.service";
import {inject} from "@angular/core";
import {Router} from "@angular/router";
const TOKEN_HEADER_KEY = 'Authorization';
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenService = inject(TokenStorageService);
  const router = inject(Router);
  let authReq = req;
  const token = tokenService.getToken();
  if (token != null) {
    if(tokenService.tokenExpired(token)) {
      router.navigate(['/login']);
    }else{
      authReq = req.clone({ headers: req.headers.set(TOKEN_HEADER_KEY, 'Bearer ' + token) });
    }

  }
  return next(authReq);
};
