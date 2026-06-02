import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Order, OrderItem, Address } from '../../../models/admin';
import { Observable, of, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

interface OrderFilters {
  status: string;
  paymentStatus: string;
  dateRange: string;
  searchTerm: string;
}

@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './order-management.component.html',
  styleUrl: './order-management.component.css'
})
export class OrderManagementComponent implements OnInit {
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  selectedOrder: Order | null = null;
  isOrderDetailsOpen = false;
  isLoading = false;

  filters: OrderFilters = {
    status: 'All',
    paymentStatus: 'All',
    dateRange: 'All',
    searchTerm: ''
  };

  orderStatuses = ['All', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  paymentStatuses = ['All', 'pending', 'paid', 'failed', 'refunded'];
  dateRanges = ['All', 'Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'Last 90 Days'];

  // Order statistics
  orderStats = {
    total: 0,
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
    totalRevenue: 0
  };

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  constructor() {}

  ngOnInit() {
    this.loadOrders();
    this.setupSearch();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private setupSearch(): void {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(searchTerm => {
      this.filters.searchTerm = searchTerm;
      this.filterOrders();
    });
  }

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value);
  }

  loadOrders(): void {
    this.isLoading = true;
    // Mock API call - in real app, this would fetch from backend
    setTimeout(() => {
      this.orders = this.generateMockOrders();
      this.filteredOrders = [...this.orders];
      this.calculateOrderStats();
      this.isLoading = false;
    }, 1000);
  }

  private generateMockOrders(): Order[] {
    return [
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
          },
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
        totalAmount: 7997,
        status: 'pending',
        paymentStatus: 'paid',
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
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        trackingNumber: 'TRK123456789'
      },
      {
        id: 2,
        orderNumber: 'ORD-2024-002',
        customerName: 'Jane Smith',
        customerEmail: 'jane@example.com',
        customerPhone: '+91 9876543211',
        items: [
          {
            id: 3,
            productId: 3,
            productName: 'Summer Maxi Dress',
            productImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=500&fit=crop',
            quantity: 1,
            price: 3499,
            size: 'S',
            color: 'Pink'
          }
        ],
        totalAmount: 3299,
        status: 'shipped',
        paymentStatus: 'paid',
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
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        trackingNumber: 'TRK987654321'
      },
      {
        id: 3,
        orderNumber: 'ORD-2024-003',
        customerName: 'Mike Johnson',
        customerEmail: 'mike@example.com',
        customerPhone: '+91 9876543212',
        items: [
          {
            id: 4,
            productId: 1,
            productName: 'Elegant Floral Dress',
            productImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
            quantity: 1,
            price: 4999,
            size: 'L',
            color: 'Floral'
          }
        ],
        totalAmount: 4999,
        status: 'delivered',
        paymentStatus: 'paid',
        shippingAddress: {
          street: '789 Pine Rd',
          city: 'Bangalore',
          state: 'Karnataka',
          zipCode: '560001',
          country: 'India'
        },
        billingAddress: {
          street: '789 Pine Rd',
          city: 'Bangalore',
          state: 'Karnataka',
          zipCode: '560001',
          country: 'India'
        },
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        estimatedDelivery: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        trackingNumber: 'TRK456789123'
      }
    ];
  }

  private calculateOrderStats(): void {
    this.orderStats = {
      total: this.orders.length,
      pending: this.orders.filter(o => o.status === 'pending').length,
      processing: this.orders.filter(o => o.status === 'processing').length,
      shipped: this.orders.filter(o => o.status === 'shipped').length,
      delivered: this.orders.filter(o => o.status === 'delivered').length,
      cancelled: this.orders.filter(o => o.status === 'cancelled').length,
      totalRevenue: this.orders
        .filter(o => o.paymentStatus === 'paid')
        .reduce((sum, o) => sum + o.totalAmount, 0)
    };
  }

  filterOrders(): void {
    let filtered = [...this.orders];

    // Filter by status
    if (this.filters.status && this.filters.status !== 'All') {
      filtered = filtered.filter(order => order.status === this.filters.status);
    }

    // Filter by payment status
    if (this.filters.paymentStatus && this.filters.paymentStatus !== 'All') {
      filtered = filtered.filter(order => order.paymentStatus === this.filters.paymentStatus);
    }

    // Filter by date range
    if (this.filters.dateRange && this.filters.dateRange !== 'All') {
      const now = new Date();
      const filterDate = this.getDateForRange(this.filters.dateRange);
      filtered = filtered.filter(order => order.createdAt >= filterDate);
    }

    // Filter by search term
    if (this.filters.searchTerm) {
      const searchLower = this.filters.searchTerm.toLowerCase();
      filtered = filtered.filter(order =>
        order.orderNumber.toLowerCase().includes(searchLower) ||
        order.customerName.toLowerCase().includes(searchLower) ||
        order.customerEmail.toLowerCase().includes(searchLower) ||
        order.customerPhone.includes(searchLower)
      );
    }

    this.filteredOrders = filtered;
  }

  private getDateForRange(range: string): Date {
    const now = new Date();
    switch (range) {
      case 'Today':
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
      case 'Yesterday':
        return new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
      case 'Last 7 Days':
        return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      case 'Last 30 Days':
        return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      case 'Last 90 Days':
        return new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      default:
        return new Date(0);
    }
  }

  onFilterChange(): void {
    this.filterOrders();
  }

  selectOrder(order: Order): void {
    this.selectedOrder = order;
    this.isOrderDetailsOpen = true;
  }

  closeOrderDetails(): void {
    this.selectedOrder = null;
    this.isOrderDetailsOpen = false;
  }

  updateOrderStatus(status: string): void {
    if (!this.selectedOrder) return;

    this.isLoading = true;

    // Update order status
    this.selectedOrder.status = status as Order['status'];
    this.selectedOrder.updatedAt = new Date();

    // Update the order in the main array
    const index = this.orders.findIndex(o => o.id === this.selectedOrder!.id);
    if (index !== -1) {
      this.orders[index] = { ...this.selectedOrder };
    }

    setTimeout(() => {
      this.isLoading = false;
      this.filterOrders();
      this.calculateOrderStats();
    }, 1000);
  }

  updatePaymentStatus(status: string): void {
    if (!this.selectedOrder) return;

    this.isLoading = true;

    // Update payment status
    this.selectedOrder.paymentStatus = status as Order['paymentStatus'];
    this.selectedOrder.updatedAt = new Date();

    // Update the order in the main array
    const index = this.orders.findIndex(o => o.id === this.selectedOrder!.id);
    if (index !== -1) {
      this.orders[index] = { ...this.selectedOrder };
    }

    setTimeout(() => {
      this.isLoading = false;
      this.filterOrders();
      this.calculateOrderStats();
    }, 1000);
  }

  deleteOrder(order: Order): void {
    if (!confirm(`Are you sure you want to delete order ${order.orderNumber}?`)) {
      return;
    }

    this.orders = this.orders.filter(o => o.id !== order.id);
    this.filterOrders();
    this.calculateOrderStats();
  }

  exportOrders(): void {
    // Mock export functionality
    const csvContent = this.generateOrdersCSV();
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  private generateOrdersCSV(): string {
    const headers = ['Order Number', 'Customer Name', 'Email', 'Phone', 'Total Amount', 'Status', 'Payment Status', 'Created Date'];
    const rows = this.filteredOrders.map(order => [
      order.orderNumber,
      order.customerName,
      order.customerEmail,
      order.customerPhone,
      order.totalAmount.toString(),
      order.status,
      order.paymentStatus,
      order.createdAt.toISOString()
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'pending': return 'status-warning';
      case 'processing': return 'status-info';
      case 'shipped': return 'status-primary';
      case 'delivered': return 'status-success';
      case 'cancelled': return 'status-danger';
      case 'paid': return 'status-success';
      case 'failed': return 'status-danger';
      case 'refunded': return 'status-secondary';
      default: return 'status-secondary';
    }
  }

  getStatusText(status: string): string {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  formatAddress(address: Address): string {
    return `${address.street}, ${address.city}, ${address.state} ${address.zipCode}, ${address.country}`;
  }

  getItemsTotal(items: OrderItem[]): number {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}
