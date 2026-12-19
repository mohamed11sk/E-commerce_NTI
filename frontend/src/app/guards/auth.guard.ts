import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../services/auth-services';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthServices);
  const router = inject(Router);

  if (!auth.isLoggedIn()) return router.createUrlTree(['/auth/login']);
  if (auth.getRole()) return true;

  auth.removetoken();
  return router.createUrlTree(['/auth/login']);
};
