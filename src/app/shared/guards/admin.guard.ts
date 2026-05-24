import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../common/services/auth.service';
import { inject } from '@angular/core';
import { RolesEnum } from '../enums/rolesEnum';

export const adminGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const admin = authService.getUser();
  if (admin !== null) {
    const isAuthenticated = !!admin.id;
    const isAdmin = admin.role && admin.role === RolesEnum.ADMIN;
    if (isAuthenticated && isAdmin) {
      return true;
    }
  }

  router.navigate(['/auth/login']);
  return false;

};
