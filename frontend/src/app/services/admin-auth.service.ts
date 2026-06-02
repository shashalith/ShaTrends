import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, map, tap } from 'rxjs/operators';
import { AdminUser } from '../models/admin';

@Injectable({
  providedIn: 'root'
})
export class AdminAuthService {
  private currentUserSubject = new BehaviorSubject<AdminUser | null>(null);
  private tokenSubject = new BehaviorSubject<string | null>(null);
  private isLoadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);

  // Mock admin users
  private adminUsers: AdminUser[] = [
    {
      id: 1,
      email: 'admin@styleshop.com',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      permissions: ['products', 'orders', 'customers', 'stock'],
      lastLogin: new Date(),
      createdAt: new Date('2024-01-01')
    },
    {
      id: 2,
      email: 'superadmin@styleshop.com',
      firstName: 'Super',
      lastName: 'Admin',
      role: 'super_admin',
      permissions: ['products', 'orders', 'customers', 'stock', 'settings', 'users'],
      lastLogin: new Date(),
      createdAt: new Date('2024-01-01')
    }
  ];

  constructor() {
    this.loadAuthFromStorage();
  }

  get currentUser$(): Observable<AdminUser | null> {
    return this.currentUserSubject.asObservable();
  }

  get token$(): Observable<string | null> {
    return this.tokenSubject.asObservable();
  }

  get isLoading$(): Observable<boolean> {
    return this.isLoadingSubject.asObservable();
  }

  get error$(): Observable<string | null> {
    return this.errorSubject.asObservable();
  }

  get currentUserValue(): AdminUser | null {
    return this.currentUserSubject.value;
  }

  get tokenValue(): string | null {
    return this.tokenSubject.value;
  }

  get isAdmin$(): Observable<boolean> {
    return this.currentUser$.pipe(
      map(user => user !== null)
    );
  }

  login(email: string, password: string): Observable<{ user: AdminUser; token: string }> {
    this.setLoading(true);
    this.clearError();

    return of(this.performLogin(email, password)).pipe(
      delay(1000), // Simulate API delay
      tap(response => {
        if (response && response.user && response.token) {
          this.handleAuthSuccess(response.user, response.token);
        } else {
          this.setError('Invalid email or password');
        }
        this.setLoading(false);
      }),
      map(response => {
        if (!response || !response.user || !response.token) {
          throw new Error('Invalid email or password');
        }
        return response as { user: AdminUser; token: string };
      })
    );
  }

  logout(): void {
    this.clearAuth();
    this.removeAuthFromStorage();
  }

  private performLogin(email: string, password: string): { user: AdminUser | null; token: string } | null {
    // In a real app, you'd hash and compare passwords
    // For demo, we'll accept specific credentials
    const adminUser = this.adminUsers.find(u => u.email === email);

    if (adminUser && password === 'admin123') {
      const token = this.generateToken(adminUser);
      return { user: adminUser, token };
    }

    return null;
  }

  private generateToken(user: AdminUser): string {
    // In a real app, you'd use JWT or similar
    return btoa(JSON.stringify({
      id: user.id,
      email: user.email,
      role: user.role,
      exp: Date.now() + 3600000 // 1 hour
    }));
  }

  private handleAuthSuccess(user: AdminUser, token: string): void {
    this.currentUserSubject.next(user);
    this.tokenSubject.next(token);
    this.saveAuthToStorage(user, token);
  }

  private clearAuth(): void {
    this.currentUserSubject.next(null);
    this.tokenSubject.next(null);
    this.clearError();
  }

  private setLoading(loading: boolean): void {
    this.isLoadingSubject.next(loading);
  }

  private setError(error: string): void {
    this.errorSubject.next(error);
  }

  private clearError(): void {
    this.errorSubject.next(null);
  }

  private saveAuthToStorage(user: AdminUser, token: string): void {
    localStorage.setItem('admin_token', token);
    localStorage.setItem('admin_user', JSON.stringify(user));
  }

  private loadAuthFromStorage(): void {
    const token = localStorage.getItem('admin_token');
    const userStr = localStorage.getItem('admin_user');

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        this.tokenSubject.next(token);
        this.currentUserSubject.next(user);
      } catch (error) {
        console.error('Error parsing stored admin user data:', error);
        this.removeAuthFromStorage();
      }
    }
  }

  private removeAuthFromStorage(): void {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
  }
}
