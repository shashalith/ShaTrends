import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Product } from '../../../models/product';
import { StockAlert } from '../../../models/admin';
import { Observable, of, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

interface StockItem extends Product {
  currentStock: number;
  minStock: number;
  maxStock: number;
  reorderPoint: number;
  lastUpdated: Date;
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock' | 'overstock';
  stockHistory: StockHistoryEntry[];
}

interface StockHistoryEntry {
  date: Date;
  action: 'added' | 'removed' | 'adjusted' | 'reordered';
  quantity: number;
  reason: string;
  previousStock: number;
  newStock: number;
}

@Component({
  selector: 'app-stock-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './stock-management.component.html',
  styleUrl: './stock-management.component.css'
})
export class StockManagementComponent implements OnInit {
  stockItems: StockItem[] = [];
  filteredStockItems: StockItem[] = [];
  stockAlerts: StockAlert[] = [];
  selectedStockItem: StockItem | null = null;
  isEditing = false;
  isLoading = false;
  searchTerm = '';
  selectedStatus = '';
  stockStatuses = ['All', 'in_stock', 'low_stock', 'out_of_stock', 'overstock'];

  // Stock adjustment form
  adjustmentForm = {
    action: 'added' as 'added' | 'removed' | 'adjusted',
    quantity: 0,
    reason: ''
  };

  // Batch operations
  selectedItems: number[] = [];
  batchOperation = '';
  batchQuantity = 0;

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  constructor() {}

  ngOnInit() {
    this.loadStockData();
    this.loadStockAlerts();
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
      this.filterStockItems();
    });
  }

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value);
  }

  loadStockData(): void {
    this.isLoading = true;
    // Mock API call - in real app, this would fetch from backend
    setTimeout(() => {
      this.stockItems = this.generateMockStockData();
      this.filteredStockItems = [...this.stockItems];
      this.isLoading = false;
    }, 1000);
  }

  loadStockAlerts(): void {
    // Mock alerts data
    this.stockAlerts = [
      {
        id: 1,
        productId: 2,
        productName: 'Classic Little Black Dress',
        currentStock: 5,
        minStock: 20,
        alertType: 'low_stock',
        createdAt: new Date(Date.now() - 86400000)
      },
      {
        id: 2,
        productId: 3,
        productName: 'Summer Maxi Dress',
        currentStock: 0,
        minStock: 15,
        alertType: 'out_of_stock',
        createdAt: new Date(Date.now() - 172800000)
      }
    ];
  }

  private generateMockStockData(): StockItem[] {
    return [
      {
        id: 1,
        name: 'Elegant Floral Dress',
        price: 4999,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
        relatedImages: [],
        category: 'Dresses',
        description: 'A beautiful floral dress perfect for spring and summer occasions',
        rating: 4.5,
        reviews: 128,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Floral', 'Pink', 'Blue'],
        stock: 45,
        currentStock: 45,
        minStock: 20,
        maxStock: 100,
        reorderPoint: 25,
        lastUpdated: new Date(Date.now() - 86400000),
        stockStatus: 'in_stock',
        stockHistory: [
          {
            date: new Date(Date.now() - 86400000),
            action: 'added',
            quantity: 20,
            reason: 'Restock from supplier',
            previousStock: 25,
            newStock: 45
          }
        ]
      },
      {
        id: 2,
        name: 'Classic Little Black Dress',
        price: 5999,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
        relatedImages: [],
        category: 'Dresses',
        description: 'The timeless little black dress every woman needs',
        rating: 4.8,
        reviews: 245,
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['Black', 'Navy', 'Charcoal'],
        stock: 5,
        currentStock: 5,
        minStock: 20,
        maxStock: 80,
        reorderPoint: 25,
        lastUpdated: new Date(Date.now() - 172800000),
        stockStatus: 'low_stock',
        stockHistory: [
          {
            date: new Date(Date.now() - 172800000),
            action: 'removed',
            quantity: 15,
            reason: 'Customer orders',
            previousStock: 20,
            newStock: 5
          }
        ]
      },
      {
        id: 3,
        name: 'Summer Maxi Dress',
        price: 3499,
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=500&fit=crop',
        relatedImages: [],
        category: 'Dresses',
        description: 'Flowing maxi dress perfect for beach days and summer evenings',
        rating: 4.7,
        reviews: 203,
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['White', 'Blue', 'Yellow', 'Pink'],
        stock: 0,
        currentStock: 0,
        minStock: 15,
        maxStock: 60,
        reorderPoint: 20,
        lastUpdated: new Date(Date.now() - 259200000),
        stockStatus: 'out_of_stock',
        stockHistory: [
          {
            date: new Date(Date.now() - 259200000),
            action: 'removed',
            quantity: 15,
            reason: 'Customer orders',
            previousStock: 15,
            newStock: 0
          }
        ]
      }
    ];
  }

  filterStockItems(): void {
    let filtered = [...this.stockItems];

    // Filter by status
    if (this.selectedStatus && this.selectedStatus !== 'All') {
      filtered = filtered.filter(item => item.stockStatus === this.selectedStatus);
    }

    // Filter by search term
    if (this.searchTerm) {
      const searchLower = this.searchTerm.toLowerCase();
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchLower) ||
        item.category.toLowerCase().includes(searchLower) ||
        item.stockStatus.toLowerCase().includes(searchLower)
      );
    }

    this.filteredStockItems = filtered;
  }

  onStatusChange(status: string): void {
    this.selectedStatus = status;
    this.filterStockItems();
  }

  selectStockItem(item: StockItem): void {
    this.selectedStockItem = item;
    this.isEditing = true;
    this.adjustmentForm = {
      action: 'added',
      quantity: 0,
      reason: ''
    };
  }

  closeEdit(): void {
    this.selectedStockItem = null;
    this.isEditing = false;
    this.adjustmentForm = {
      action: 'added',
      quantity: 0,
      reason: ''
    };
  }

  saveStockAdjustment(): void {
    if (!this.selectedStockItem || !this.adjustmentForm.reason || this.adjustmentForm.quantity <= 0) {
      return;
    }

    this.isLoading = true;

    // Calculate new stock
    let newStock = this.selectedStockItem.currentStock;
    if (this.adjustmentForm.action === 'added') {
      newStock += this.adjustmentForm.quantity;
    } else if (this.adjustmentForm.action === 'removed') {
      newStock -= this.adjustmentForm.quantity;
    } else if (this.adjustmentForm.action === 'adjusted') {
      newStock = this.adjustmentForm.quantity;
    }

    // Update stock item
    const previousStock = this.selectedStockItem.currentStock;
    this.selectedStockItem.currentStock = newStock;
    this.selectedStockItem.lastUpdated = new Date();
    this.selectedStockItem.stockStatus = this.calculateStockStatus(newStock, this.selectedStockItem.minStock, this.selectedStockItem.maxStock);

    // Add to history
    this.selectedStockItem.stockHistory.push({
      date: new Date(),
      action: this.adjustmentForm.action,
      quantity: this.adjustmentForm.quantity,
      reason: this.adjustmentForm.reason,
      previousStock,
      newStock
    });

    setTimeout(() => {
      this.isLoading = false;
      this.closeEdit();
      this.filterStockItems();
      this.updateStockAlerts();
    }, 1000);
  }

  private calculateStockStatus(currentStock: number, minStock: number, maxStock: number): StockItem['stockStatus'] {
    if (currentStock === 0) return 'out_of_stock';
    if (currentStock < minStock) return 'low_stock';
    if (currentStock > maxStock) return 'overstock';
    return 'in_stock';
  }

  private updateStockAlerts(): void {
    // Update alerts based on new stock levels
    this.stockAlerts = [];

    this.stockItems.forEach(item => {
      if (item.currentStock < item.minStock) {
        this.stockAlerts.push({
          id: item.id,
          productId: item.id,
          productName: item.name,
          currentStock: item.currentStock,
          minStock: item.minStock,
          alertType: 'low_stock',
          createdAt: new Date()
        });
      } else if (item.currentStock === 0) {
        this.stockAlerts.push({
          id: item.id + 1000,
          productId: item.id,
          productName: item.name,
          currentStock: item.currentStock,
          minStock: item.minStock,
          alertType: 'out_of_stock',
          createdAt: new Date()
        });
      }
    });
  }

  toggleItemSelection(itemId: number): void {
    const index = this.selectedItems.indexOf(itemId);
    if (index > -1) {
      this.selectedItems.splice(index, 1);
    } else {
      this.selectedItems.push(itemId);
    }
  }

  selectAllItems(): void {
    if (this.selectedItems.length === this.filteredStockItems.length) {
      this.selectedItems = [];
    } else {
      this.selectedItems = this.filteredStockItems.map(item => item.id);
    }
  }

  performBatchOperation(): void {
    if (!this.batchOperation || this.selectedItems.length === 0) {
      return;
    }

    this.isLoading = true;

    this.selectedItems.forEach(itemId => {
      const item = this.stockItems.find(s => s.id === itemId);
      if (item) {
        let newStock = item.currentStock;

        if (this.batchOperation === 'add') {
          newStock += this.batchQuantity;
        } else if (this.batchOperation === 'remove') {
          newStock -= this.batchQuantity;
        } else if (this.batchOperation === 'set') {
          newStock = this.batchQuantity;
        }

        item.currentStock = Math.max(0, newStock);
        item.lastUpdated = new Date();
        item.stockStatus = this.calculateStockStatus(item.currentStock, item.minStock, item.maxStock);
      }
    });

    setTimeout(() => {
      this.isLoading = false;
      this.selectedItems = [];
      this.batchOperation = '';
      this.batchQuantity = 0;
      this.filterStockItems();
      this.updateStockAlerts();
    }, 1000);
  }

  getStockStatusBadgeClass(status: string): string {
    switch (status) {
      case 'in_stock': return 'status-success';
      case 'low_stock': return 'status-warning';
      case 'out_of_stock': return 'status-danger';
      case 'overstock': return 'status-info';
      default: return 'status-secondary';
    }
  }

  getStockStatusText(status: string): string {
    switch (status) {
      case 'in_stock': return 'In Stock';
      case 'low_stock': return 'Low Stock';
      case 'out_of_stock': return 'Out of Stock';
      case 'overstock': return 'Overstock';
      default: return status;
    }
  }

  exportStockReport(): void {
    // Mock export functionality
    const csvContent = this.generateStockCSV();
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stock-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  private generateStockCSV(): string {
    const headers = ['Product ID', 'Product Name', 'Category', 'Current Stock', 'Min Stock', 'Max Stock', 'Status', 'Last Updated'];
    const rows = this.filteredStockItems.map(item => [
      item.id,
      item.name,
      item.category,
      item.currentStock,
      item.minStock,
      item.maxStock,
      this.getStockStatusText(item.stockStatus),
      item.lastUpdated.toISOString()
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }
}
