import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from './models/user.model'
import { environment } from '../../../environment';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private api = `${environment.apiUrl}/api`;

  constructor(private http: HttpClient) {}

  register(user: User) {
    return this.http.post(`${this.api}/register`, user);
  }

  login(user: User) {
    return this.http.post(`${this.api}/login`, user);
  }

  isLoggedIn(): boolean {
  return !!localStorage.getItem('user');
}

setUser(user: any) {
  localStorage.setItem('user', JSON.stringify(user));
}

logout() {
  localStorage.removeItem('user');
}
}