import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { AuthServices } from '../services/auth-services';

export const adminGuard: CanActivateFn = (
  _route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const auth = inject(AuthServices);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    return router.createUrlTree(['/auth/login'], {
      queryParams: { returnUrl: state.url },
    });
  }

  const role = auth.getRole();
  if (role === 'admin') return true;
  if (role === 'user') return router.createUrlTree(['/home']);

  auth.removetoken();
  return router.createUrlTree(['/auth/login']);
};
