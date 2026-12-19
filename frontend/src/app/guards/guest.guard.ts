import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../services/auth-services';

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthServices);
  const router = inject(Router);

  if (!auth.isLoggedIn()) return true;

  const role = auth.getRole();
  if (role === 'admin') return router.createUrlTree(['/admin/dashboard']);
  if (role === 'user') return router.createUrlTree(['/home']);

  auth.removetoken();
  return true;
};
