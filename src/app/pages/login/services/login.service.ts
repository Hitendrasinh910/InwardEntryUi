import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginModel } from '../models/login.model';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private baseUrl = environment.apiUrl;
  private apiUrl = `${this.baseUrl}/User`;

  constructor(private http: HttpClient, private router: Router) {}

  loginUser(login: LoginModel): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, login);
  }

  private loggedInSubject = new BehaviorSubject<boolean>(!!localStorage.getItem('userId'));
  loggedIn$ = this.loggedInSubject.asObservable();

  login(userId: string) {
    localStorage.setItem('userId', userId);
    this.loggedInSubject.next(true);
  }

  logout() {
    localStorage.removeItem('userId');
    this.loggedInSubject.next(false);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('userId');
  }
}
