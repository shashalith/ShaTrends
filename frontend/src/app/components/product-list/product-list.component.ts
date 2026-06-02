import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

interface CategoryWithImage {
  name: string;
  image: string;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: CategoryWithImage[] = [];
  selectedCategory: string | null = null;
  sortBy: string = 'newest';

  constructor(private productService: ProductService) { }

  ngOnInit() {
    this.loadProducts();
    this.loadCategories();
  }

  loadCategories() {
    const allCategories = this.productService.getCategories();
    const categoryImages: { [key: string]: string } = {
      'Casual Wear': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=200&q=80',
      'Kurta, pajama': 'https://images.unsplash.com/photo-1589894404892-45134a5f5f0f?w=200&q=80',
      'Formal Wear': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=200&q=80',
      'Kurtis': 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=200&q=80',
      'Nightsuits': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&q=80',
      'Dress Material': 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=200&q=80',
      'Tops': 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=200&q=80',
      'Lehenga choli': 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=200&q=80',
      'Saree': 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=200&q=80',
      'Skirt': 'https://images.unsplash.com/photo-1583496661160-fb5886a0uj9a?w=200&q=80',
      'Sherwani': 'https://images.unsplash.com/photo-1593032465171-761c919c8f8c?w=200&q=80',
      'Jacket': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&q=80',
      'Coat': 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=200&q=80',
      'Bandhani': 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=200&q=80',
      'Salwar Suit': 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=200&q=80',
      'Anarkali': 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=200&q=80',
      'Palazzo': 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=200&q=80',
      'Blazer': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=200&q=80',
      'Shirt': 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&q=80',
      'Trousers': 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=200&q=80',
      'Ethnic Wear': 'https://images.unsplash.com/photo-1589894404892-45134a5f5f0f?w=200&q=80',
      'Party Wear': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=200&q=80',
      'Office Wear': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=200&q=80'
    };

    this.categories = allCategories
      .filter(cat => categoryImages[cat])
      .map(cat => ({
        name: cat,
        image: categoryImages[cat]
      }));
  }

  loadProducts() {
    this.products = this.productService.getProducts();
    this.applySort();
  }

  filterByCategory(category: string | null) {
    this.selectedCategory = category;
    if (category) {
      this.products = [...this.productService.getProductsByCategory(category)];
    } else {
      this.products = [...this.productService.getProducts()];
    }
    this.applySort();
  }

  applySort() {
    const sorted = [...this.products];
    switch (this.sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => b.id - a.id);
    }
    this.products = sorted;
  }

  onSortChange(event: any) {
    this.sortBy = event.target.value;
    this.applySort();
  }
}
