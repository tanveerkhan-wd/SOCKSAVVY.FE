import { Injectable } from '@angular/core';
import { LoginRequest } from '../interfaces/LoginRequest';
import { Observable } from 'rxjs';
import { LoginResponseViewModel } from '../models/LoginResponseViewModel';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private readonly baseApiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient
  ) { }

  login(credentials: LoginRequest): Observable<LoginResponseViewModel> {
    return this.http.post<LoginResponseViewModel>(`${this.baseApiUrl}/auth/login`, credentials);
  }
}
