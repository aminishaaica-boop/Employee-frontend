import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export const API_URL = 'https://localhost:7261/api'; // change port here

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    return this.http.post<any>(`${API_URL}/auth/login`, { username, password })
      .pipe(tap(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('username', res.username);
      }));
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  }

  get token(): string | null { return localStorage.getItem('token'); }
  get username(): string { return localStorage.getItem('username') ?? ''; }
  get isLoggedIn(): boolean { return !!this.token; }
}