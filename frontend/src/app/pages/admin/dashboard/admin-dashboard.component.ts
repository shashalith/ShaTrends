import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminAuthService } from '../../../services/admin-auth.service';
import { Observable, BehaviorSubject } from 'rxjs';
import { AdminStats } from '../../../models/admin';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  adminStats$!: Observable<AdminStats | null>;
  currentUser$!: Observable<any>;
  isMenuOpen = false;
  private statsSubject = new BehaviorSubject<AdminStats | null>(null);

  constructor(private adminAuthService: AdminAuthService) {}

  ngOnInit() {
    this.currentUser$ = this.adminAuthService.currentUser$;
    this.adminStats$ = this.statsSubject.asObservable();
    this.loadAdminStats();
  }

  loadAdminStats(): void {
    // Mock stats data - in real app, this would come from API
    const mockStats: AdminStats = {
      totalProducts: 156,
      totalOrders: 1243,
      totalUsers: 8934,
      totalRevenue: 2456789,
      pendingOrders: 47,
      lowStockProducts: 8,
      recentOrders: [
        {
          id: 1,
          orderNumber: 'ORD-2024-001',
          customerName: 'John Doe',
          customerEmail: 'john@example.com',
          customerPhone: '+91 9876543210',
          items: [
            {
              id: 1,
              productId: 1,
              productName: 'Elegant Floral Dress',
              productImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
              quantity: 1,
              price: 4999,
              size: 'M',
              color: 'Floral'
            }
          ],
          totalAmount: 4999,
          status: 'pending' as const,
          paymentStatus: 'paid' as const,
          shippingAddress: {
            street: '123 Main St',
            city: 'Mumbai',
            state: 'Maharashtra',
            zipCode: '400001',
            country: 'India'
          },
          billingAddress: {
            street: '123 Main St',
            city: 'Mumbai',
            state: 'Maharashtra',
            zipCode: '400001',
            country: 'India'
          },
          createdAt: new Date(),
          updatedAt: new Date(),
          estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
        },
        {
          id: 2,
          orderNumber: 'ORD-2024-002',
          customerName: 'Jane Smith',
          customerEmail: 'jane@example.com',
          customerPhone: '+91 9876543211',
          items: [
            {
              id: 2,
              productId: 2,
              productName: 'Classic Little Black Dress',
              productImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
              quantity: 2,
              price: 5999,
              size: 'L',
              color: 'Black'
            }
          ],
          totalAmount: 5996,
          status: 'shipped' as const,
          paymentStatus: 'paid' as const,
          shippingAddress: {
            street: '456 Oak Ave',
            city: 'Delhi',
            state: 'Delhi',
            zipCode: '110001',
            country: 'India'
          },
          billingAddress: {
            street: '456 Oak Ave',
            city: 'Delhi',
            state: 'Delhi',
            zipCode: '110001',
            country: 'India'
          },
          createdAt: new Date(Date.now() - 86400000),
          updatedAt: new Date(Date.now() - 86400000),
          estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
        }
      ],
      topProducts: [
        {
          id: 1,
          name: 'Elegant Floral Dress',
          price: 4999,
          image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
          relatedImages: [
            'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=500&fit=crop',
            'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=500&fit=crop'
          ],
          category: 'Dresses',
          description: 'A beautiful floral dress perfect for spring and summer occasions',
          rating: 4.5,
          reviews: 128,
          sizes: ['S', 'M', 'L', 'XL', 'XXL'],
          colors: ['Floral', 'Pink', 'Blue'],
          stock: 45
        },
        {
          id: 2,
          name: 'Classic Little Black Dress',
          price: 5999,
          image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
          relatedImages: [
            'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=500&fit=crop',
            'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=500&fit=crop'
          ],
          category: 'Dresses',
          description: 'The timeless little black dress every woman needs',
          rating: 4.8,
          reviews: 245,
          sizes: ['XS', 'S', 'M', 'L', 'XL'],
          colors: ['Black', 'Navy', 'Charcoal'],
          stock: 120
        }
      ]
    };

    this.statsSubject.next(mockStats);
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

  getStatusClass(status: string): string {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'processing': return 'status-processing';
      case 'shipped': return 'status-shipped';
      case 'delivered': return 'status-delivered';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-default';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'pending': return 'Pending';
      case 'processing': return 'Processing';
      case 'shipped': return 'Shipped';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  }
}
