import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PermissionService } from './permission.service';

export const moduleGuard: CanActivateFn = (route) => {
  // sessionStorage does not exist during server-side rendering
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return true;

  const router = inject(Router);
  const permissionService = inject(PermissionService);
  const { moduleIds, action } = route.data;

  return permissionService.hasAccess(moduleIds, action)
    ? true
    : router.createUrlTree(['/welcome']);
};