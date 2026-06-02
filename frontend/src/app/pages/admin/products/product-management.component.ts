import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Product } from '../../../models/product';
import { Observable, of, Subject, throwError } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

interface ProductFormData {
  name: string;
  price: number;
  category: string;
  description: string;
  sizes: string[];
  colors: string[];
  stock: number;
  image: string;
  relatedImages: string[];
}

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-management.component.html',
  styleUrl: './product-management.component.css'
})
export class ProductManagementComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedProduct: Product | null = null;
  isEditing = false;
  isLoading = false;
  searchTerm = '';
  selectedCategory = '';
  categories = ['All', 'Men', 'Women', 'Kids', 'Accessories'];
  sortBy = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';

  // Form data
  productForm: ProductFormData = {
    name: '',
    price: 0,
    category: 'Men',
    description: '',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Blue'],
    stock: 0,
    image: '',
    relatedImages: ['', '', '']
  };

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  constructor() {}

  ngOnInit() {
    this.loadProducts();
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
      this.filterProducts();
    });
  }

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value);
  }

  loadProducts(): void {
    this.isLoading = true;
    // Mock API call - in real app, this would fetch from backend
    setTimeout(() => {
      this.products = this.generateMockProducts();
      this.filteredProducts = [...this.products];
      this.isLoading = false;
    }, 1000);
  }

  private generateMockProducts(): Product[] {
    return [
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
      },
      {
        id: 3,
        name: 'Summer Maxi Dress',
        price: 3499,
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=500&fit=crop',
        relatedImages: [
          'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=500&fit=crop',
          'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=500&fit=crop'
        ],
        category: 'Dresses',
        description: 'Flowing maxi dress perfect for beach days and summer evenings',
        rating: 4.7,
        reviews: 203,
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['White', 'Blue', 'Yellow', 'Pink'],
        stock: 95
      }
    ];
  }

  filterProducts(): void {
    let filtered = [...this.products];

    // Filter by category
    if (this.selectedCategory && this.selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === this.selectedCategory);
    }

    // Filter by search term
    if (this.searchTerm) {
      const searchLower = this.searchTerm.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower)
      );
    }

    // Sort products
    filtered.sort((a, b) => {
      const aValue = a[this.sortBy as keyof Product];
      const bValue = b[this.sortBy as keyof Product];

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return this.sortOrder === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return this.sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

    this.filteredProducts = filtered;
  }

  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    this.filterProducts();
  }

  onSortChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.sortBy = target.value;
    this.filterProducts();
  }

  onSortOrderToggle(): void {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.filterProducts();
  }

  selectProduct(product: Product): void {
    this.selectedProduct = product;
    this.isEditing = true;
    this.productForm = {
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      sizes: [...product.sizes],
      colors: [...product.colors],
      stock: 50, // Mock stock value
      image: product.image,
      relatedImages: [...product.relatedImages]
    };
  }

  createNewProduct(): void {
    this.selectedProduct = null;
    this.isEditing = true;
    this.productForm = {
      name: '',
      price: 0,
      category: 'Men',
      description: '',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'White'],
      stock: 0,
      image: '',
      relatedImages: ['', '', '']
    };
  }

  saveProduct(): void {
    if (!this.validateForm()) {
      return;
    }

    this.isLoading = true;

    if (this.selectedProduct) {
      // Update existing product
      const index = this.products.findIndex(p => p.id === this.selectedProduct?.id);
      if (index !== -1) {
        this.products[index] = {
          ...this.selectedProduct,
          ...this.productForm
        };
      }
    } else {
      // Create new product
      const newProduct: Product = {
        id: Math.max(...this.products.map(p => p.id)) + 1,
        ...this.productForm,
        rating: 0,
        reviews: 0
      };
      this.products.push(newProduct);
    }

    setTimeout(() => {
      this.isLoading = false;
      this.cancelEdit();
      this.filterProducts();
    }, 1000);
  }

  deleteProduct(product: Product): void {
    if (!confirm(`Are you sure you want to delete "${product.name}"?`)) {
      return;
    }

    this.products = this.products.filter(p => p.id !== product.id);
    this.filterProducts();
  }

  cancelEdit(): void {
    this.selectedProduct = null;
    this.isEditing = false;
    this.resetForm();
  }

  private resetForm(): void {
    this.productForm = {
      name: '',
      price: 0,
      category: 'Men',
      description: '',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'White'],
      stock: 0,
      image: '',
      relatedImages: ['', '', '']
    };
  }

  private validateForm(): boolean {
    return !!(
      this.productForm.name.trim() &&
      this.productForm.price > 0 &&
      this.productForm.category &&
      this.productForm.description.trim() &&
      this.productForm.sizes.length > 0 &&
      this.productForm.colors.length > 0 &&
      this.productForm.stock >= 0
    );
  }

  onImageUpload(event: Event): void {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];

    if (file) {
      // In a real app, you'd upload to server
      // For demo, we'll use a placeholder
      const reader = new FileReader();
      reader.onload = (e) => {
        this.productForm.image = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  addRelatedImage(): void {
    if (this.productForm.relatedImages.length < 5) {
      this.productForm.relatedImages.push('');
    }
  }

  removeRelatedImage(index: number): void {
    this.productForm.relatedImages.splice(index, 1);
  }

  onRelatedImageUpload(event: Event, index: number): void {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.productForm.relatedImages[index] = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }
}
