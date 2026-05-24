import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../common/services/auth.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const isAuthenticated = !!authService.getToken();

  if (isAuthenticated) {
    return true;
  } else {
    const router = new Router();
    router.navigate(['/login']);
    return false;
  }
};
