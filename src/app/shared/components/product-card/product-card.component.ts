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
          <img 
            *ngIf="product.image_url" 
            [src]="product.image_url" 
            [alt]="product.name"
            loading="lazy"
            (error)="onImageError($event)">
          <div *ngIf="!product.image_url || imageError" class="placeholder-icon">
            {{ getProductIcon() }}
          </div>
          <button class="wishlist-btn" type="button" (click)="toggleWishlist($event)">♡</button>
          <div class="image-overlay">
            <span class="view-text">Ver detalle →</span>
          </div>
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
      position: relative;
    }
    .product-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 15px 40px rgba(0, 149, 255, 0.25);
      border-color: #0095ff;
    }
    .product-link { text-decoration: none; color: inherit; display: block; }
    .product-image {
      position: relative;
      height: 220px;
      background: linear-gradient(135deg, #0a0a0a, #1a1a2e);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .product-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    .product-card:hover .product-image img {
      transform: scale(1.08);
    }
    .placeholder-icon { font-size: 70px; opacity: 0.85; }
    .wishlist-btn {
      position: absolute;
      top: 12px;
      right: 12px;
      background: rgba(0,0,0,0.6);
      backdrop-filter: blur(6px);
      border: none;
      color: white;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 18px;
      z-index: 2;
      transition: all 0.2s;
    }
    .wishlist-btn:hover { background: #ef4444; transform: scale(1.1); }
    .image-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.85));
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 20px;
      opacity: 0;
      transition: opacity 0.3s;
    }
    .product-card:hover .image-overlay { opacity: 1; }
    .view-text {
      color: #0095ff;
      font-weight: 700;
      font-size: 14px;
    }
    .product-info { padding: 18px; }
    .product-info h3 {
      color: white;
      font-size: 15px;
      margin: 0 0 10px 0;
      font-weight: 600;
      line-height: 1.3;
    }
    .price {
      color: #0095ff;
      font-size: 20px;
      font-weight: 900;
      margin: 0;
    }
    .product-actions { padding: 0 18px 18px; }
    .add-to-cart {
      width: 100%;
      background: #2a2a2a;
      color: white;
      border: 1px solid #0095ff;
      padding: 10px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      transition: all 0.3s;
    }
    .add-to-cart:hover { background: #0095ff; }
  `]
})
export class ProductCardComponent {
  @Input() product: any;
  imageError = false;

  constructor(
    private cartService: CartService,
    private slugService: SlugService
  ) {}

  getProductUrl(): string[] {
    const slug = this.slugService.generateSlug(this.product?.name || 'producto');
    return ['/product', this.product?.id, slug];
  }

  getProductIcon(): string {
    const categoryId = this.product?.category_id;
    const icons: any = { 1: '🎱', 2: '🔴', 3: '🔺', 4: '🟦', 5: '🧤', 6: '💼', 7: '🛠️' };
    return icons[categoryId] || '🎱';
  }

  onImageError(event: any) {
    this.imageError = true;
  }

  addToCart() {
    this.cartService.addToCart(this.product.id);
  }

  toggleWishlist(event: Event) {
    event.preventDefault();
    event.stopPropagation();
  }
}