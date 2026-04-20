import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, UrlTree } from '@angular/router';
import { catchError, map, Observable, of } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
// import { UserRightService } from './pages/user-right/services/user-right.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router, 
    // private userRightService: UserRightService,
    private toastr: ToastrService
  ) {}

  // canActivate(): boolean | UrlTree {
  //   const userId = localStorage.getItem('userId');

  //   if (userId) {
  //     return true;
  //   }
  //   return this.router.parseUrl('/login'); 
  // }

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean | UrlTree> {
    const userId = localStorage.getItem('userId');
    const userRole = localStorage.getItem('userRole')

    if (!userId) {
      return of(this.router.parseUrl('/login'));
    }
    const currentPath = route.routeConfig?.path?.toLowerCase() || '';
    if(currentPath == 'user' && userRole == 'Admin'){
      return of(true)
    }
    if(currentPath == 'inward-entry' && userRole == 'Inward'){
      return of(true)
    }
    if(currentPath == 'account-entry' && userRole == 'Account'){
      return of(true)
    }
    if(currentPath == 'dashboard' && userRole == 'HOD'){
      return of(true)
    }
    return of(false, this.router.parseUrl('/login'))
  }

}
