import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {TokenStorageService} from "../token-storage.service";
import {Role} from "../../../utils/role";

export const anyRoleGuard: CanActivateFn = (route, state) => {
  const tokenStorageService = inject(TokenStorageService);
  const router = inject(Router);

  if (tokenStorageService.getAuthorities().length > 0) {
    return tokenStorageService.getAuthorities().includes(Role.USER) || tokenStorageService.getAuthorities().includes(Role.ADMIN)
      || tokenStorageService.getAuthorities().includes(Role.OWNER);
  } else {
    router.navigate(['/login'], { queryParams: { returnUrl: state.url }});
    return false;
  }

};
