import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AdminAuthService } from '../../../services/admin-auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent implements OnInit {
  currentUser$!: Observable<any>;
  isMenuOpen = true;

  constructor(private adminAuthService: AdminAuthService, private router: Router) {}

  ngOnInit() {
    this.currentUser$ = this.adminAuthService.currentUser$;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout(): void {
    this.adminAuthService.logout();
  }

  get greeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  }

  getCurrentPageTitle(): string {
    const url = this.router.url;
    if (url.includes('/admin/products')) return 'Products';
    if (url.includes('/admin/orders')) return 'Orders';
    if (url.includes('/admin/customers')) return 'Customers';
    if (url.includes('/admin/stock')) return 'Stock';
    if (url.includes('/admin/delivery')) return 'Delivery';
    return 'Dashboard';
  }
}
