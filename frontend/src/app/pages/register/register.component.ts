import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/user';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
  registerData: RegisterRequest = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
  };

  isLoading$!: Observable<boolean>;
  error$!: Observable<string | null>;
  showPassword = false;
  showConfirmPassword = false;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.isLoading$ = this.authService.isLoading$;
    this.error$ = this.authService.error$;
  }

  onSubmit(): void {
    if (this.isFormValid) {
      this.authService.register(this.registerData).subscribe({
        next: () => {
          // Navigation will be handled by router guard or component
          console.log('Registration successful');
        },
        error: (error) => {
          console.error('Registration failed:', error);
        }
      });
    }
  }

  togglePasswordVisibility(field: 'password' | 'confirmPassword'): void {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  get isFormValid(): boolean {
    return this.registerData.firstName.trim() !== '' &&
           this.registerData.lastName.trim() !== '' &&
           this.registerData.email.trim() !== '' &&
           this.registerData.password.trim() !== '' &&
           this.registerData.confirmPassword.trim() !== '' &&
           this.isValidEmail(this.registerData.email) &&
           this.isPasswordValid(this.registerData.password) &&
           this.registerData.password === this.registerData.confirmPassword;
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private isPasswordValid(password: string): boolean {
    // Basic password validation: at least 8 characters
    return password.length >= 8;
  }

  get passwordStrength(): string {
    const password = this.registerData.password;
    if (!password) return '';

    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;

    switch (strength) {
      case 0:
      case 1:
        return 'weak';
      case 2:
      case 3:
        return 'medium';
      case 4:
      case 5:
        return 'strong';
      default:
        return '';
    }
  }

  get passwordStrengthText(): string {
    switch (this.passwordStrength) {
      case 'weak':
        return 'Weak password';
      case 'medium':
        return 'Medium strength';
      case 'strong':
        return 'Strong password';
      default:
        return '';
    }
  }
}
