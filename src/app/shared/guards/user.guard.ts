import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../common/services/auth.service';
import { RolesEnum } from '../enums/rolesEnum';

export const userGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const user = authService.getUser();
  const isAuthenticated = !!user.id;
  const isUser = user.role && user.role === RolesEnum.USER;

  if (isAuthenticated && isUser) {
    return true;
  } else {
    const router = new Router();
    router.navigate(['/auth/login']);
    return false;
  }
};
