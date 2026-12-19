import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthServices } from '../services/auth-services';

export const authinterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthServices);
  const token = auth.gettoken();

  if (!token) return next(req);

  return next(
    req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    }),
  );
};
