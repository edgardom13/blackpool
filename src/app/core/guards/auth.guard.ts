import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  let isAuthenticated = false;
  authService.currentUser$.subscribe(user => {
    isAuthenticated = !!user;
  });

  if (!isAuthenticated) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  let userRole = '';
  authService.currentUser$.subscribe(async (user) => {
    if (user) {
      const profile = await authService.getUserProfile();
      userRole = profile?.role || 'user';
    }
  });

  if (userRole !== 'admin') {
    router.navigate(['/']);
    return false;
  }
  return true;
};