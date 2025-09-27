import { CanActivateFn, ActivatedRouteSnapshot } from '@angular/router';
import { inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const platformId = inject(PLATFORM_ID);
  if (!isPlatformBrowser(platformId)) return true;

  const router = inject(Router);
  const role = localStorage.getItem('role') || '';
  const allowed = route.data['roles'] as string[];
  if (allowed && !allowed.includes(role)) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};
