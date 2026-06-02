import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, map, tap } from 'rxjs/operators';
import { User, LoginRequest, RegisterRequest, AuthResponse, AuthState } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private tokenSubject = new BehaviorSubject<string | null>(null);
  private isLoadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);

  // Mock user database
  private users: User[] = [];
  private nextUserId = 1;

  constructor() {
    // Check for existing auth data on service initialization
    this.loadAuthFromStorage();
  }

  // Observables for components to subscribe to
  get currentUser$(): Observable<User | null> {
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

  get isAuthenticated$(): Observable<boolean> {
    return this.currentUser$.pipe(
      map(user => user !== null)
    );
  }

  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  get tokenValue(): string | null {
    return this.tokenSubject.value;
  }

  login(loginRequest: LoginRequest): Observable<AuthResponse> {
    this.setLoading(true);
    this.clearError();

    return of(this.performLogin(loginRequest)).pipe(
      delay(1000), // Simulate API delay
      tap(response => {
        if (response) {
          this.handleAuthSuccess(response);
        } else {
          this.setError('Invalid email or password');
        }
        this.setLoading(false);
      }),
      // Filter out null responses and throw error instead
      map(response => {
        if (!response) {
          throw new Error('Invalid email or password');
        }
        return response;
      })
    );
  }

  register(registerRequest: RegisterRequest): Observable<AuthResponse> {
    this.setLoading(true);
    this.clearError();

    // Validate passwords match
    if (registerRequest.password !== registerRequest.confirmPassword) {
      this.setError('Passwords do not match');
      this.setLoading(false);
      return throwError(() => new Error('Passwords do not match'));
    }

    // Check if user already exists
    if (this.users.find(u => u.email === registerRequest.email)) {
      this.setError('User with this email already exists');
      this.setLoading(false);
      return throwError(() => new Error('User already exists'));
    }

    return of(this.performRegister(registerRequest)).pipe(
      delay(1500), // Simulate API delay
      tap(response => {
        this.handleAuthSuccess(response);
        this.setLoading(false);
      })
    );
  }

  logout(): void {
    this.clearAuth();
    this.removeAuthFromStorage();
  }

  private performLogin(loginRequest: LoginRequest): AuthResponse | null {
    const user = this.users.find(u => u.email === loginRequest.email);

    // In a real app, you'd hash and compare passwords
    // For demo, we'll accept any password for existing users
    if (user) {
      const token = this.generateToken(user);
      const refreshToken = this.generateRefreshToken(user);

      return {
        user,
        token,
        refreshToken
      };
    }

    return null;
  }

  private performRegister(registerRequest: RegisterRequest): AuthResponse {
    const newUser: User = {
      id: this.nextUserId++,
      email: registerRequest.email,
      firstName: registerRequest.firstName,
      lastName: registerRequest.lastName,
      phone: registerRequest.phone,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.users.push(newUser);

    const token = this.generateToken(newUser);
    const refreshToken = this.generateRefreshToken(newUser);

    return {
      user: newUser,
      token,
      refreshToken
    };
  }

  private generateToken(user: User): string {
    // In a real app, you'd use JWT or similar
    return btoa(JSON.stringify({
      id: user.id,
      email: user.email,
      exp: Date.now() + 3600000 // 1 hour
    }));
  }

  private generateRefreshToken(user: User): string {
    // In a real app, you'd generate a proper refresh token
    return btoa(JSON.stringify({
      id: user.id,
      type: 'refresh',
      exp: Date.now() + 604800000 // 7 days
    }));
  }

  private handleAuthSuccess(response: AuthResponse): void {
    this.currentUserSubject.next(response.user);
    this.tokenSubject.next(response.token);
    this.saveAuthToStorage(response);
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

  private saveAuthToStorage(response: AuthResponse): void {
    localStorage.setItem('auth_token', response.token);
    localStorage.setItem('refresh_token', response.refreshToken);
    localStorage.setItem('current_user', JSON.stringify(response.user));
  }

  private loadAuthFromStorage(): void {
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('current_user');

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        this.tokenSubject.next(token);
        this.currentUserSubject.next(user);
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        this.removeAuthFromStorage();
      }
    }
  }

  private removeAuthFromStorage(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('current_user');
  }
}
