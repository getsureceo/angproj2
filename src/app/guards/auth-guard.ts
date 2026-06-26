import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  
  let authService = inject(AuthService)
  let router = inject(Router)

  if(!authService.isAuthenticatedUser()){
    alert('You are not authorized to view this route/page../')
    router.navigate(['/login'])
    return false;
  }
  return true;
};
