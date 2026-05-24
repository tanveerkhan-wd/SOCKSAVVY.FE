import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../common/services/auth.service';
import { inject } from '@angular/core';
import { RolesEnum } from '../enums/rolesEnum';

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);

  const token = authService.getToken();
  const user = authService.getUser();

  if (token && user) {
    const router = new Router();
    if (user.role && user.role === RolesEnum.ADMIN) {
      router.navigate(['/admin/dashboard']);
    } else {
      router.navigate(['/']);
    }
    return false;
  }
  return true;
};
