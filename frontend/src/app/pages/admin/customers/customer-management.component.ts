import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Customer, Address } from '../../../models/admin';
import { Observable, of, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-customer-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './customer-management.component.html',
  styleUrl: './customer-management.component.css'
})
export class CustomerManagementComponent implements OnInit {
  customers: Customer[] = [];
  filteredCustomers: Customer[] = [];
  selectedCustomer: Customer | null = null;
  isCustomerDetailsOpen = false;
  isLoading = false;
  searchTerm = '';
  selectedStatus = '';

  customerStatuses = ['All', 'active', 'inactive', 'banned'];

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  constructor() {}

  ngOnInit() {
    this.loadCustomers();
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
      this.searchTerm = searchTerm;
      this.filterCustomers();
    });
  }

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value);
  }

  loadCustomers(): void {
    this.isLoading = true;
    // Mock API call - in real app, this would fetch from backend
    setTimeout(() => {
      this.customers = this.generateMockCustomers();
      this.filteredCustomers = [...this.customers];
      this.isLoading = false;
    }, 1000);
  }

  private generateMockCustomers(): Customer[] {
    return [
      {
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phone: '+91 9876543210',
        addresses: [
          {
            street: '123 Main St',
            city: 'Mumbai',
            state: 'Maharashtra',
            zipCode: '400001',
            country: 'India'
          }
        ],
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        lastOrderAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        totalOrders: 12,
        totalSpent: 45999,
        status: 'active'
      },
      {
        id: 2,
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@example.com',
        phone: '+91 9876543211',
        addresses: [
          {
            street: '456 Oak Ave',
            city: 'Delhi',
            state: 'Delhi',
            zipCode: '110001',
            country: 'India'
          }
        ],
        createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
        lastOrderAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        totalOrders: 8,
        totalSpent: 32999,
        status: 'active'
      },
      {
        id: 3,
        firstName: 'Mike',
        lastName: 'Johnson',
        email: 'mike@example.com',
        phone: '+91 9876543212',
        addresses: [
          {
            street: '789 Pine Rd',
            city: 'Bangalore',
            state: 'Karnataka',
            zipCode: '560001',
            country: 'India'
          }
        ],
        createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
        lastOrderAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        totalOrders: 25,
        totalSpent: 89999,
        status: 'active'
      }
    ];
  }

  filterCustomers(): void {
    let filtered = [...this.customers];

    // Filter by status
    if (this.selectedStatus && this.selectedStatus !== 'All') {
      filtered = filtered.filter(customer => customer.status === this.selectedStatus);
    }

    // Filter by search term
    if (this.searchTerm) {
      const searchLower = this.searchTerm.toLowerCase();
      filtered = filtered.filter(customer =>
        customer.firstName.toLowerCase().includes(searchLower) ||
        customer.lastName.toLowerCase().includes(searchLower) ||
        customer.email.toLowerCase().includes(searchLower) ||
        customer.phone.includes(searchLower)
      );
    }

    this.filteredCustomers = filtered;
  }

  onStatusChange(status: string): void {
    this.selectedStatus = status;
    this.filterCustomers();
  }

  selectCustomer(customer: Customer): void {
    this.selectedCustomer = customer;
    this.isCustomerDetailsOpen = true;
  }

  closeCustomerDetails(): void {
    this.selectedCustomer = null;
    this.isCustomerDetailsOpen = false;
  }

  updateCustomerStatus(status: string): void {
    if (!this.selectedCustomer) return;

    this.isLoading = true;

    // Update customer status
    this.selectedCustomer.status = status as Customer['status'];

    // Update the customer in the main array
    const index = this.customers.findIndex(c => c.id === this.selectedCustomer!.id);
    if (index !== -1) {
      this.customers[index] = { ...this.selectedCustomer };
    }

    setTimeout(() => {
      this.isLoading = false;
      this.closeCustomerDetails();
      this.filterCustomers();
    }, 1000);
  }

  deleteCustomer(customer: Customer): void {
    if (!confirm(`Are you sure you want to delete customer ${customer.firstName} ${customer.lastName}?`)) {
      return;
    }

    this.customers = this.customers.filter(c => c.id !== customer.id);
    this.filterCustomers();
  }

  getAverageOrderValue(customer: Customer): number {
    return Math.round(customer.totalSpent / customer.totalOrders);
  }

  getCustomerStats(): any {
    const stats = {
      total: this.customers.length,
      active: this.customers.filter(c => c.status === 'active').length,
      inactive: this.customers.filter(c => c.status === 'inactive').length,
      banned: this.customers.filter(c => c.status === 'banned').length,
      totalRevenue: this.customers.reduce((sum, c) => sum + c.totalSpent, 0),
      avgOrders: this.customers.length > 0 ? Math.round(this.customers.reduce((sum, c) => sum + c.totalOrders, 0) / this.customers.length) : 0
    };
    return stats;
  }

  exportCustomers(): void {
    // Mock export functionality
    const csvContent = this.generateCustomersCSV();
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `customers-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  private generateCustomersCSV(): string {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Status', 'Total Orders', 'Total Spent', 'Created Date', 'Last Order'];
    const rows = this.filteredCustomers.map(customer => [
      customer.id.toString(),
      `${customer.firstName} ${customer.lastName}`,
      customer.email,
      customer.phone,
      customer.status,
      customer.totalOrders.toString(),
      customer.totalSpent.toString(),
      customer.createdAt.toISOString(),
      customer.lastOrderAt?.toISOString() || ''
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'active': return 'status-success';
      case 'inactive': return 'status-warning';
      case 'banned': return 'status-danger';
      default: return 'status-secondary';
    }
  }

  getStatusText(status: string): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  formatAddress(address: Address): string {
    return `${address.street}, ${address.city}, ${address.state} ${address.zipCode}, ${address.country}`;
  }

  getDaysSinceLastOrder(lastOrderDate?: Date): string {
    if (!lastOrderDate) return 'Never';

    const now = new Date();
    const diffTime = now.getTime() - lastOrderDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  }
}
