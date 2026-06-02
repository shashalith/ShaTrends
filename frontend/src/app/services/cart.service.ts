import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  public cart$: Observable<CartItem[]> = this.cartSubject.asObservable();

  constructor() {
    this.loadCartFromLocalStorage();
  }

  addToCart(item: CartItem) {
    const existingItem = this.cart.find(
      c => c.product.id === item.product.id && 
           c.selectedSize === item.selectedSize && 
           c.selectedColor === item.selectedColor
    );

    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      this.cart.push(item);
    }
    this.updateCart();
  }

  removeFromCart(productId: number, size: string, color: string) {
    this.cart = this.cart.filter(
      item => !(item.product.id === productId && 
                item.selectedSize === size && 
                item.selectedColor === color)
    );
    this.updateCart();
  }

  updateQuantity(productId: number, size: string, color: string, quantity: number) {
    const item = this.cart.find(
      c => c.product.id === productId && 
           c.selectedSize === size && 
           c.selectedColor === color
    );
    if (item && quantity > 0) {
      item.quantity = quantity;
      this.updateCart();
    }
  }

  getCart(): CartItem[] {
    return this.cart;
  }

  getCartCount(): number {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  getTotalPrice(): number {
    return this.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  clearCart() {
    this.cart = [];
    this.updateCart();
  }

  private updateCart() {
    this.cartSubject.next([...this.cart]);
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  private loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cart = JSON.parse(savedCart);
      this.cartSubject.next([...this.cart]);
    }
  }
}
