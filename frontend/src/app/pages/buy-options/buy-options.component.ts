import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';
import { Product } from '../../models/product';

@Component({
  selector: 'app-buy-options',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './buy-options.component.html',
  styleUrls: ['./buy-options.component.css']
})
export class BuyOptionsComponent {
  product?: Product;
  quantity = 1;
  size = '';
  color = '';
  selectedBuyOption = 'Cash on Delivery';
  buyOptions = ['Cash on Delivery', 'UPI / Wallet'];
  errorMessage = '';

  get maxQuantity(): number {
    if (!this.product || typeof this.product.stock !== 'number') return 10;
    return this.product.stock > 0 ? this.product.stock : 10;
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    window.scrollTo(0, 0);

    const params = this.route.snapshot.queryParamMap;
    const productId = Number(params.get('productId'));
    const quantity = Number(params.get('quantity')) || 1;
    const size = params.get('size') || '';
    const color = params.get('color') || '';
    const option = params.get('option') || this.selectedBuyOption;

    const product = this.productService.getProductById(productId);
    if (!product) {
      this.errorMessage = 'Product not found. Please return to the shop and try again.';
      return;
    }

    this.product = product;
    this.quantity = quantity;
    this.size = size || product.sizes[0] || '';
    this.color = color || product.colors[0] || '';
    this.selectedBuyOption = this.buyOptions.includes(option) ? option : this.selectedBuyOption;
  }

  confirmPurchase() {
    if (!this.product) {
      return;
    }

    if (!this.size || !this.color) {
      this.errorMessage = 'Please choose your size and color before proceeding.';
      return;
    }

    const cartItem: CartItem = {
      product: this.product,
      quantity: this.quantity,
      selectedSize: this.size,
      selectedColor: this.color
    };

    this.cartService.clearCart();
    this.cartService.addToCart(cartItem);
    alert(`You chose ${this.selectedBuyOption}. Proceeding to checkout for ${this.product.name}.`);
    this.router.navigate(['/shop']);
  }

  goBack() {
    this.router.navigate(['/shop']);
  }
}
