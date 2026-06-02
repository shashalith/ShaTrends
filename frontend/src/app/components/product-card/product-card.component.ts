import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input() product!: Product;
  isLiked = false;
  selectedSize: string = '';
  selectedColor: string = '';
  quantity: number = 1;
  showFullDescription = false;

  constructor(private cartService: CartService, private router: Router) { }

  ngOnInit() {
    if (this.product) {
      this.selectedSize = this.product.sizes[0] || '';
      this.selectedColor = this.product.colors[0] || '';
    }
  }

  toggleDescription() {
    this.showFullDescription = !this.showFullDescription;
  }

  toggleLike() {
    this.isLiked = !this.isLiked;
  }

  selectSize(size: string) {
    this.selectedSize = size;
  }

  selectColor(color: string) {
    this.selectedColor = color;
  }

  addToCart() {
    if (!this.selectedSize || !this.selectedColor) {
      alert('Please select size and color');
      return;
    }
    const cartItem: CartItem = {
      product: this.product,
      quantity: this.quantity,
      selectedSize: this.selectedSize,
      selectedColor: this.selectedColor
    };
    this.cartService.addToCart(cartItem);
    alert(`${this.product.name} added to cart!`);
    this.quantity = 1;
  }

  buyNow() {
    if (!this.selectedSize || !this.selectedColor) {
      alert('Please select size and color');
      return;
    }
    this.router.navigate(['/buy-options'], {
      queryParams: {
        productId: this.product.id,
        quantity: this.quantity,
        size: this.selectedSize,
        color: this.selectedColor
      }
    });
  }

  onImageError(event: any) {
    // Add error class for styling
    event.target.classList.add('error');
    // Fallback to a reliable dress placeholder image if the original image fails to load
    event.target.src = 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop';
  }

  selectImage(imageUrl: string) {
    // Replace the main product image with the selected related image
    this.product.image = imageUrl;
  }

  onRelatedImageError(event: any) {
    // Fallback for related images
    event.target.src = 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=100&h=100&fit=crop';
  }
}
