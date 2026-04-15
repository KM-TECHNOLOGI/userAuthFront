import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthStore {

  token = signal<string | null>(null);
  isLoggedIn = signal<boolean>(false);

  setToken(token: string) {
    this.token.set(token);
    this.isLoggedIn.set(true);
    localStorage.setItem('token', token);
  }

  logout() {
    this.token.set(null);
    this.isLoggedIn.set(false);
    localStorage.removeItem('token');
  }

  loadFromStorage() {
    const token = localStorage.getItem('token');
    if (token) {
      this.token.set(token);
      this.isLoggedIn.set(true);
    }
  }
}