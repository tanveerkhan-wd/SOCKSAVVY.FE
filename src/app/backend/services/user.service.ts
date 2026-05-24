import { Injectable } from '@angular/core';
import { Configurations } from '../../app.constant';
import { HttpClient } from '@angular/common/http';
import { UserResponseViewModel } from '../../shared/common/models/UserResponseViewModel';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly baseApiUrl: string = '';

  constructor(
    private http: HttpClient,
    private readonly configurations: Configurations
  ) {
    this.baseApiUrl = this.configurations.buildEndpoint('User');
  }

  getUsers(): Observable<UserResponseViewModel[]> {
    return this.http.get<UserResponseViewModel[]>(this.baseApiUrl);
  }

  getUserDetails(userId: number): Observable<UserResponseViewModel> {
    return this.http.get<UserResponseViewModel>(`${this.baseApiUrl}/${userId}`);
  }

  addUser(user: any): Observable<UserResponseViewModel> {
    return this.http.post<UserResponseViewModel>(this.baseApiUrl+'/add', user);
  }

  updateUser(userId: number, user: any): Observable<UserResponseViewModel> {
    return this.http.put<UserResponseViewModel>(`${this.baseApiUrl}/${userId}`, user);
  }

  deleteUser(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseApiUrl}/${userId}`);
  }
}
