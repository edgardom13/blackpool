import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { SlugService } from '../../../core/services/slug.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="product-card">
      <a [routerLink]="getProductUrl()" class="product-link">
        <div class="product-image">
          <div class="placeholder-icon">{{ getProductIcon() }}</div>
          <button class="wishlist-btn" type="button" (click)="toggleWishlist($event)">♡</button>
        </div>
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <p class="price">\${{ product.price | number:'1.0-0' }}</p>
        </div>
      </a>
      <div class="product-actions">
        <button class="add-to-cart" type="button" (click)="addToCart()">
          🛒 Añadir al carrito
        </button>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      background: #1a1a1a;
      border-radius: 12px;
      overflow: hidden;
      transition: transform 0.3s, box-shadow 0.3s;
      border: 1px solid #2a2a2a;
    }
    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2);
      border-color: #3b82f6;
    }
    .product-link {
      text-decoration: none;
      color: inherit;
      display: block;
    }
    .product-image {
      position: relative;
      height: 200px;
      background: linear-gradient(135deg, #0a0a0a, #1a1a2e);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .placeholder-icon { font-size: 70px; }
    .wishlist-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(0,0,0,0.5);
      border: none;
      color: white;
      width: 35px;
      height: 35px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 18px;
    }
    .product-info { padding: 20px; }
    .product-info h3 {
      color: white;
      font-size: 15px;
      margin: 0 0 10px 0;
      font-weight: 500;
    }
    .price {
      color: #3b82f6;
      font-size: 20px;
      font-weight: bold;
      margin: 0;
    }
    .product-actions { padding: 0 20px 20px; }
    .add-to-cart {
      width: 100%;
      background: #2a2a2a;
      color: white;
      border: 1px solid #3b82f6;
      padding: 10px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s;
    }
    .add-to-cart:hover { background: #3b82f6; }
  `]
})
export class ProductCardComponent {
  @Input() product: any;

  constructor(
    private cartService: CartService,
    private slugService: SlugService
  ) {}

  /**
   * Genera la URL con ID + slug del producto
   * Ejemplo: /product/4/tiza-premium
   */
  getProductUrl(): string[] {
    const id = this.product?.id;
    const name = this.product?.name || 'producto';
    const slug = this.slugService.generateSlug(name);
    return ['/product', id, slug];
  }

  getProductIcon(): string {
    const categoryId = this.product?.category_id || this.product?.categories?.id;
    const icons: any = { 1: '🎱', 2: '🔴', 3: '🔺', 4: '🟦', 5: '🧤', 6: '💼', 7: '🛠️' };
    return icons[categoryId] || '🎱';
  }

  addToCart() {
    this.cartService.addToCart(this.product.id);
  }

  toggleWishlist(event: Event) {
    event.preventDefault();
    event.stopPropagation();
  }
}