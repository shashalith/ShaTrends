import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit() {
    this.loadCart();
    this.cartService.cart$.subscribe(() => this.loadCart());
  }

  loadCart() {
    this.cartItems = this.cartService.getCart();
  }

  get totalPrice(): number {
    return this.cartService.getTotalPrice();
  }

  increaseQuantity(item: CartItem) {
    this.cartService.updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1);
  }

  decreaseQuantity(item: CartItem) {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1);
    }
  }

  removeItem(item: CartItem) {
    this.cartService.removeFromCart(item.product.id, item.selectedSize, item.selectedColor);
  }

  checkout() {
    if (this.cartItems.length === 0) {
      return;
    }
    alert(`Ready to pay ₹${this.totalPrice} for ${this.cartItems.length} item(s).`);
    this.router.navigate(['/shop']);
  }

  continueShopping() {
    this.router.navigate(['/shop']);
  }
}
