import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

// Without an interceptor, you may need to add the token manually to every request.
// With the interceptor, Angular automatically attaches:
// This is especially useful for:
// - Profile API
// - Orders API
// - Cart API
// - Admin API
// - Dashboard API
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  if (token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(authReq);
  }

  return next(req);
};