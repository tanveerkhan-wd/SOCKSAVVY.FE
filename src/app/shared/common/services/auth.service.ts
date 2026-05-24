import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from '../../../auth/interfaces/LoginRequest';
import { LoginResponseViewModel } from '../../../auth/models/LoginResponseViewModel';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly baseApiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  setToken(token: string) {
    sessionStorage.setItem('token', token);
  }

  getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  setUser(userDetails: any) {
    sessionStorage.setItem('user', JSON.stringify({
      id: userDetails.id,
      email: userDetails.email,
      phoneNumber: userDetails.phoneNumber,
      role: userDetails.role,
      allRoles: userDetails.allRoles
    }));
  }

  getUser(): any {
    const user = sessionStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  logout() {
    sessionStorage.clear();
    localStorage.clear();
    this.router.navigate(['/']);
  }
}
