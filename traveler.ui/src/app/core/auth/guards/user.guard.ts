import {CanActivateFn} from '@angular/router';
import {inject} from "@angular/core";
import {TokenStorageService} from "../token-storage.service";
import {Role} from "../../../utils/role";

export const userGuard: CanActivateFn = (route, state) => {
    const tokenStorageService = inject(TokenStorageService);
    return tokenStorageService.getAuthorities().includes(Role.USER);
};
