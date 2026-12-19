import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthServices } from '../services/auth-services';

export const authinterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthServices);

  const token = auth.gettoken();

  if (token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });

    return next(authReq);
  }

  return next(req);
};