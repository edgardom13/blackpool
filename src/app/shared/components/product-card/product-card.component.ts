import { Component, Input, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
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
          <div class="pedestal-glow"></div>
          <img
            *ngIf="product.image_url && !imageError"
            [src]="product.image_url"
            [alt]="product.name"
            loading="lazy"
            (error)="onImageError($event)">
          <div *ngIf="!product.image_url || imageError" class="placeholder-icon">
            {{ getProductIcon() }}
          </div>
          <button class="wishlist-btn" type="button" (click)="toggleWishlist($event)" aria-label="Favorito">♡</button>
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
        <button
          class="add-to-cart"
          [class.added]="addedSuccess"
          [disabled]="adding || product?.stock === 0"
          type="button"
          (click)="onActionClick($event)">
          <ng-container *ngIf="product?.stock === 0">Agotado</ng-container>
          <ng-container *ngIf="product?.stock !== 0 && adding">⏳ Añadiendo...</ng-container>
          <ng-container *ngIf="product?.stock !== 0 && !adding && addedSuccess">👁️ Ver producto</ng-container>
          <ng-container *ngIf="product?.stock !== 0 && !adding && !addedSuccess">🛒 Añadir al carrito</ng-container>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      background: linear-gradient(180deg, rgba(15, 24, 48, 0.85) 0%, rgba(7, 11, 24, 0.95) 100%);
      border-radius: 18px;
      overflow: hidden;
      transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
      border: 1px solid rgba(56, 189, 248, 0.32);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.65), inset 0 0 20px rgba(0, 149, 255, 0.08);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .product-card:hover {
      transform: translateY(-7px);
      border-color: #38bdf8;
      box-shadow: 0 18px 42px rgba(0, 149, 255, 0.35), 0 0 24px rgba(139, 92, 246, 0.3);
    }
    .product-link {
      text-decoration: none;
      color: inherit;
      display: block;
    }
    .product-image {
      position: relative;
      width: 100%;
      aspect-ratio: 1 / 1;
      background: radial-gradient(circle at 50% 55%, rgba(0, 149, 255, 0.22) 0%, rgba(139, 92, 246, 0.14) 45%, rgba(5, 9, 20, 0.95) 85%);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-bottom: 1px solid rgba(56, 189, 248, 0.16);
    }
    .pedestal-glow {
      position: absolute;
      bottom: 14px;
      width: 72%;
      height: 18px;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(56, 189, 248, 0.55), transparent 70%);
      filter: blur(4px);
      pointer-events: none;
    }
    .product-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      transition: transform 0.45s ease;
    }
    .product-card:hover .product-image img {
      transform: scale(1.07);
    }
    .placeholder-icon {
      font-size: 68px;
      filter: drop-shadow(0 8px 18px rgba(0, 149, 255, 0.45));
    }
    .wishlist-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(5, 9, 20, 0.65);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(56, 189, 248, 0.3);
      color: #ffffff;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 16px;
      z-index: 2;
      transition: all 0.2s ease;
    }
    .wishlist-btn:hover {
      background: #ef4444;
      border-color: #ef4444;
      transform: scale(1.1);
    }
    .image-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 55%, rgba(3, 6, 16, 0.9));
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 16px;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .product-card:hover .image-overlay { opacity: 1; }
    .view-text {
      color: #38bdf8;
      font-weight: 800;
      font-size: 13px;
    }
    .product-info {
      padding: 16px 16px 10px;
    }
    .product-info h3 {
      color: #f1f5f9;
      font-size: 14px;
      margin: 0 0 8px 0;
      font-weight: 700;
      line-height: 1.35;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .price {
      color: #ffffff;
      font-size: 20px;
      font-weight: 900;
      margin: 0;
      text-shadow: 0 0 14px rgba(0, 149, 255, 0.45);
    }
    .product-actions {
      padding: 6px 16px 16px;
      position: relative;
      z-index: 3;
    }
    .add-to-cart {
      width: 100%;
      background: linear-gradient(135deg, rgba(0, 149, 255, 0.22), rgba(139, 92, 246, 0.25));
      color: #ffffff;
      border: 1px solid rgba(56, 189, 248, 0.55);
      padding: 10px 12px;
      border-radius: 10px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 700;
      transition: all 0.25s ease;
      box-shadow: 0 0 14px rgba(0, 149, 255, 0.2);
    }
    .add-to-cart:hover:not(:disabled) {
      background: linear-gradient(135deg, #0095ff, #2563eb);
      border-color: #38bdf8;
      box-shadow: 0 0 22px rgba(0, 149, 255, 0.65);
    }
    .add-to-cart.added {
      background: linear-gradient(135deg, #0095ff, #8b5cf6);
      border-color: #38bdf8;
      box-shadow: 0 0 22px rgba(139, 92, 246, 0.65);
    }
    .add-to-cart:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `]
})
export class ProductCardComponent {
  @Input() product: any;
  imageError = false;
  adding = false;
  addedSuccess = false;

  constructor(
    private cartService: CartService,
    private slugService: SlugService,
    private router: Router,
    private cdr: ChangeDetectorRef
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

  async onActionClick(event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (this.addedSuccess) {
      this.router.navigate(this.getProductUrl());
      return;
    }

    if (!this.product?.id || this.adding) return;

    this.adding = true;
    this.cdr.detectChanges();

    try {
      await this.cartService.addToCart(this.product.id);
      this.addedSuccess = true;
    } catch (err) {
      console.error('❌ Error al agregar al carrito desde card:', err);
    } finally {
      this.adding = false;
      this.cdr.detectChanges();
    }
  }

  toggleWishlist(event: Event) {
    event.preventDefault();
    event.stopPropagation();
  }
}