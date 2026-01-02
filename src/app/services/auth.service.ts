import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private adminCredentials = {
    username: 'admin',
    password: 'admin123'
  };

  constructor() {
    this.checkAuthStatus();
  }

  isAuthenticated(): Observable<boolean> {
    return this.isAuthenticatedSubject.asObservable();
  }

  login(username: string, password: string): boolean {
    if (username === this.adminCredentials.username && 
        password === this.adminCredentials.password) {
      localStorage.setItem('adminAuth', 'true');
      this.isAuthenticatedSubject.next(true);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('adminAuth');
    this.isAuthenticatedSubject.next(false);
  }

  private checkAuthStatus(): void {
    const authStatus = localStorage.getItem('adminAuth') === 'true';
    this.isAuthenticatedSubject.next(authStatus);
  }

  getAuthStatus(): boolean {
    return this.isAuthenticatedSubject.value;
  }
}

