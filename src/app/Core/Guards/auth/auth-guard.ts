import { inject } from '@angular/core';
import { AuthService } from './../../Services/auth/auth.service';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const authService:AuthService = inject(AuthService);
  const router:Router= inject(Router);
  if(authService.userData()!=null){
return true;
  }
  return  router.createUrlTree(['LogIn']);
;
};
