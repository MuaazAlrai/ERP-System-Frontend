import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  LoginRequest,
  RegisterRequest,
  AuthResponse
} from '../../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://localhost:7024/api/Auth';
  // change port according to your backend

  constructor(private http: HttpClient) { }

register(data: RegisterRequest): Observable<any> {
  return this.http.post(`${this.apiUrl}/register`, data);
}

login(data: LoginRequest): Observable<AuthResponse> {
  return this.http.post<AuthResponse>(`${this.apiUrl}/login`, data);
}

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout() {
    localStorage.clear();
  }
  saveUser(user:any) {
  localStorage.setItem('user', JSON.stringify(user));
}

getUser() {
  const user = localStorage.getItem('user');

  return user ? JSON.parse(user) : null;
}

getRole(): string {
  return this.getUser()?.role || '';
}

isAdmin(): boolean {
  return this.getRole() === 'Admin';
}
}

