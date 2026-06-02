import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DeliveryStatus, Order } from '../../../models/admin';
import { Observable, of, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

interface DeliveryTracking extends DeliveryStatus {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  carrierInfo: CarrierInfo;
}

interface CarrierInfo {
  name: string;
  phone: string;
  website: string;
  trackingUrl: string;
}

@Component({
  selector: 'app-delivery-tracking',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './delivery-tracking.component.html',
  styleUrl: './delivery-tracking.component.css'
})
export class DeliveryTrackingComponent implements OnInit {
  deliveries: DeliveryTracking[] = [];
  filteredDeliveries: DeliveryTracking[] = [];
  selectedDelivery: DeliveryTracking | null = null;
  isTrackingDetailsOpen = false;
  isLoading = false;
  searchTerm = '';
  selectedStatus = '';
  selectedCarrier = '';

  deliveryStatuses = ['All', 'preparing', 'shipped', 'in_transit', 'out_for_delivery', 'delivered', 'failed', 'returned'];
  carriers = ['All', 'FedEx', 'UPS', 'DHL', 'Blue Dart', 'Delhivery', 'XpressBees'];

  // Tracking form
  trackingForm = {
    trackingNumber: '',
    carrier: '',
    status: 'preparing' as DeliveryStatus['status'],
    estimatedDelivery: '',
    currentLocation: '',
    notes: ''
  };

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  constructor() {}

  ngOnInit() {
    this.loadDeliveryData();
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
      this.filterDeliveries();
    });
  }

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value);
  }

  loadDeliveryData(): void {
    this.isLoading = true;
    // Mock API call - in real app, this would fetch from backend
    setTimeout(() => {
      this.deliveries = this.generateMockDeliveryData();
      this.filteredDeliveries = [...this.deliveries];
      this.isLoading = false;
    }, 1000);
  }

  private generateMockDeliveryData(): DeliveryTracking[] {
    return [
      {
        orderId: 1,
        orderNumber: 'ORD-2024-001',
        customerName: 'John Doe',
        customerEmail: 'john@example.com',
        customerPhone: '+91 9876543210',
        deliveryAddress: '123 Main St, Mumbai, Maharashtra 400001, India',
        status: 'in_transit',
        estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        actualDelivery: undefined,
        carrier: 'Blue Dart',
        trackingNumber: 'BLUEDART123456789',
        currentLocation: 'Delhi Sorting Facility',
        notes: 'Package is in transit',
        carrierInfo: {
          name: 'Blue Dart',
          phone: '1800-419-1234',
          website: 'www.bluedart.com',
          trackingUrl: 'https://www.bluedart.com/tracking'
        }
      },
      {
        orderId: 2,
        orderNumber: 'ORD-2024-002',
        customerName: 'Jane Smith',
        customerEmail: 'jane@example.com',
        customerPhone: '+91 9876543211',
        deliveryAddress: '456 Oak Ave, Delhi, Delhi 110001, India',
        status: 'out_for_delivery',
        estimatedDelivery: new Date(Date.now() + 24 * 60 * 60 * 1000),
        actualDelivery: undefined,
        carrier: 'Delhivery',
        trackingNumber: 'DELHIVERY987654321',
        currentLocation: 'Local Delivery Hub',
        notes: 'Out for delivery today',
        carrierInfo: {
          name: 'Delhivery',
          phone: '1800-419-1234',
          website: 'www.delhivery.com',
          trackingUrl: 'https://www.delhivery.com/tracking'
        }
      },
      {
        orderId: 3,
        orderNumber: 'ORD-2024-003',
        customerName: 'Mike Johnson',
        customerEmail: 'mike@example.com',
        customerPhone: '+91 9876543212',
        deliveryAddress: '789 Pine Rd, Bangalore, Karnataka 560001, India',
        status: 'delivered',
        estimatedDelivery: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        actualDelivery: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        carrier: 'FedEx',
        trackingNumber: 'FEDEX456789123',
        currentLocation: 'Delivered',
        notes: 'Successfully delivered',
        carrierInfo: {
          name: 'FedEx',
          phone: '1800-419-1234',
          website: 'www.fedex.com',
          trackingUrl: 'https://www.fedex.com/tracking'
        }
      },
      {
        orderId: 4,
        orderNumber: 'ORD-2024-004',
        customerName: 'Sarah Wilson',
        customerEmail: 'sarah@example.com',
        customerPhone: '+91 9876543213',
        deliveryAddress: '321 Elm St, Chennai, Tamil Nadu 600001, India',
        status: 'failed',
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        actualDelivery: undefined,
        carrier: 'XpressBees',
        trackingNumber: 'XPRESS789456123',
        currentLocation: 'Hub',
        notes: 'Delivery attempt failed - customer not available',
        carrierInfo: {
          name: 'XpressBees',
          phone: '1800-419-1234',
          website: 'www.xpressbees.com',
          trackingUrl: 'https://www.xpressbees.com/tracking'
        }
      }
    ];
  }

  filterDeliveries(): void {
    let filtered = [...this.deliveries];

    // Filter by status
    if (this.selectedStatus && this.selectedStatus !== 'All') {
      filtered = filtered.filter(delivery => delivery.status === this.selectedStatus);
    }

    // Filter by carrier
    if (this.selectedCarrier && this.selectedCarrier !== 'All') {
      filtered = filtered.filter(delivery => delivery.carrier === this.selectedCarrier);
    }

    // Filter by search term
    if (this.searchTerm) {
      const searchLower = this.searchTerm.toLowerCase();
      filtered = filtered.filter(delivery =>
        delivery.orderNumber.toLowerCase().includes(searchLower) ||
        delivery.customerName.toLowerCase().includes(searchLower) ||
        delivery.customerEmail.toLowerCase().includes(searchLower) ||
        delivery.customerPhone.includes(searchLower) ||
        delivery.trackingNumber.toLowerCase().includes(searchLower)
      );
    }

    this.filteredDeliveries = filtered;
  }

  onStatusChange(status: string): void {
    this.selectedStatus = status;
    this.filterDeliveries();
  }

  onCarrierChange(carrier: string): void {
    this.selectedCarrier = carrier;
    this.filterDeliveries();
  }

  selectDelivery(delivery: DeliveryTracking): void {
    this.selectedDelivery = delivery;
    this.isTrackingDetailsOpen = true;
  }

  closeTrackingDetails(): void {
    this.selectedDelivery = null;
    this.isTrackingDetailsOpen = false;
  }

  updateDeliveryStatus(): void {
    if (!this.selectedDelivery || !this.trackingForm.status) {
      return;
    }

    this.isLoading = true;

    // Update delivery status
    this.selectedDelivery.status = this.trackingForm.status;
    this.selectedDelivery.currentLocation = this.trackingForm.currentLocation || this.selectedDelivery.currentLocation;
    this.selectedDelivery.notes = this.trackingForm.notes;

    // Update estimated delivery if provided
    if (this.trackingForm.estimatedDelivery) {
      this.selectedDelivery.estimatedDelivery = new Date(this.trackingForm.estimatedDelivery);
    }

    // Set actual delivery date if status is delivered
    if (this.trackingForm.status === 'delivered') {
      this.selectedDelivery.actualDelivery = new Date();
    }

    // Update the delivery in the main array
    const index = this.deliveries.findIndex(d => d.orderId === this.selectedDelivery!.orderId);
    if (index !== -1) {
      this.deliveries[index] = { ...this.selectedDelivery };
    }

    setTimeout(() => {
      this.isLoading = false;
      this.closeTrackingDetails();
      this.filterDeliveries();
      this.resetTrackingForm();
    }, 1000);
  }

  private resetTrackingForm(): void {
    this.trackingForm = {
      trackingNumber: '',
      carrier: '',
      status: 'preparing',
      estimatedDelivery: '',
      currentLocation: '',
      notes: ''
    };
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'preparing': return 'status-info';
      case 'shipped': return 'status-primary';
      case 'in_transit': return 'status-warning';
      case 'out_for_delivery': return 'status-primary';
      case 'delivered': return 'status-success';
      case 'failed': return 'status-danger';
      case 'returned': return 'status-secondary';
      default: return 'status-secondary';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'preparing': return 'Preparing';
      case 'shipped': return 'Shipped';
      case 'in_transit': return 'In Transit';
      case 'out_for_delivery': return 'Out for Delivery';
      case 'delivered': return 'Delivered';
      case 'failed': return 'Failed';
      case 'returned': return 'Returned';
      default: return status;
    }
  }

  getDeliveryStats(): any {
    const stats = {
      total: this.deliveries.length,
      preparing: this.deliveries.filter(d => d.status === 'preparing').length,
      shipped: this.deliveries.filter(d => d.status === 'shipped').length,
      inTransit: this.deliveries.filter(d => d.status === 'in_transit').length,
      outForDelivery: this.deliveries.filter(d => d.status === 'out_for_delivery').length,
      delivered: this.deliveries.filter(d => d.status === 'delivered').length,
      failed: this.deliveries.filter(d => d.status === 'failed').length,
      returned: this.deliveries.filter(d => d.status === 'returned').length
    };
    return stats;
  }

  exportDeliveryReport(): void {
    // Mock export functionality
    const csvContent = this.generateDeliveryCSV();
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `delivery-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  private generateDeliveryCSV(): string {
    const headers = ['Order #', 'Customer Name', 'Email', 'Phone', 'Carrier', 'Tracking Number', 'Status', 'Estimated Delivery', 'Current Location'];
    const rows = this.filteredDeliveries.map(delivery => [
      delivery.orderNumber,
      delivery.customerName,
      delivery.customerEmail,
      delivery.customerPhone,
      delivery.carrier,
      delivery.trackingNumber,
      this.getStatusText(delivery.status),
      delivery.estimatedDelivery.toISOString(),
      delivery.currentLocation
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }

  openCarrierTracking(trackingUrl: string): void {
    window.open(trackingUrl, '_blank');
  }

  getEstimatedDays(estimatedDate: Date): number {
    const now = new Date();
    const diffTime = estimatedDate.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getDeliveryProgress(status: string): number {
    const statusProgress = {
      'preparing': 20,
      'shipped': 40,
      'in_transit': 60,
      'out_for_delivery': 80,
      'delivered': 100,
      'failed': 50,
      'returned': 100
    };
    return statusProgress[status as keyof typeof statusProgress] || 0;
  }
}
