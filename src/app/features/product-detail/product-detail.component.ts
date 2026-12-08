import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { CartService } from '../../core/services/cart.service';
import { SlugService } from '../../core/services/slug.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="detail-hero">
      <div class="container">
        <a routerLink="/shop" class="back-link">← Volver a la tienda</a>
      </div>
    </section>

    <section class="detail-content" *ngIf="product && !loading">
      <div class="container">
        <div class="detail-grid">
          <!-- Imagen del producto -->
          <div class="detail-image">
            <img 
              *ngIf="product.image_url && !imageError" 
              [src]="product.image_url" 
              [alt]="product.name"
              (error)="imageError = true">
            <div *ngIf="!product.image_url || imageError" class="image-placeholder">
              {{ getProductIcon() }}
            </div>
          </div>

          <!-- Información del producto -->
          <div class="detail-info">
            <div class="category-tag">{{ product.categories?.name || 'Producto' }}</div>
            <h1>{{ product.name }}</h1>
            <p class="price">\${{ product.price | number:'1.0-0' }}</p>
            
            <div class="description">
              <h3>Descripción</h3>
              <p>{{ product.description || 'Sin descripción disponible.' }}</p>
            </div>

            <div class="stock-info">
              <span class="stock-label">Disponibilidad:</span>
              <span class="stock-value" [class.in-stock]="product.stock > 0" [class.out-stock]="product.stock === 0">
                {{ product.stock > 0 ? product.stock + ' unidades disponibles' : 'Agotado' }}
              </span>
            </div>

            <div class="actions">
              <button 
                type="button" 
                class="btn-add-cart" 
                [disabled]="product.stock === 0"
                (click)="addToCart()">
                🛒 Añadir al carrito
              </button>
              <button 
                type="button" 
                class="btn-whatsapp" 
                [disabled]="product.stock === 0"
                (click)="orderWhatsApp()">
                📞 Pedir por WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Estado de carga -->
    <section class="detail-content" *ngIf="loading">
      <div class="container">
        <div class="loading-state">
          <div class="spinner"></div>
          <p>Cargando producto...</p>
        </div>
      </div>
    </section>

    <!-- Producto no encontrado -->
    <section class="detail-content" *ngIf="!loading && !product">
      <div class="container">
        <div class="error-state">
          <p>⚠️ Producto no encontrado</p>
          <a routerLink="/shop" class="btn-primary">Volver a la tienda</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .detail-hero {
      background: linear-gradient(135deg, #05070b, #0c1829);
      padding: 20px 0;
      border-bottom: 1px solid rgba(56, 189, 248, 0.14);
    }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .back-link {
      color: #94a3b8;
      text-decoration: none;
      font-size: 14px;
      transition: color 0.25s ease;
    }
    .back-link:hover { color: #0095ff; }
    .detail-content {
      padding: 60px 0;
      background: #06090e;
      min-height: 60vh;
    }
    .detail-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: start;
    }
    .detail-image {
      background: linear-gradient(135deg, #0a0a0a, #1a1a2e);
      border-radius: 16px;
      aspect-ratio: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(148, 163, 184, 0.15);
      overflow: hidden;
    }
    .detail-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .image-placeholder { font-size: 150px; }
    .detail-info { color: white; }
    .category-tag {
      display: inline-block;
      background: rgba(0, 149, 255, 0.15);
      color: #0095ff;
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 16px;
    }
    .detail-info h1 {
      font-size: 36px;
      font-weight: 900;
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .price {
      font-size: 42px;
      font-weight: 900;
      color: #0095ff;
      margin: 0 0 32px 0;
    }
    .description { margin-bottom: 32px; }
    .description h3 { font-size: 18px; margin: 0 0 12px 0; color: #e2e8f0; }
    .description p { color: #94a3b8; line-height: 1.7; margin: 0; }
    .stock-info {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 32px;
      padding: 16px;
      background: #101722;
      border-radius: 12px;
    }
    .stock-label { color: #94a3b8; font-size: 14px; }
    .stock-value { font-weight: 700; font-size: 14px; }
    .stock-value.in-stock { color: #10b981; }
    .stock-value.out-stock { color: #ef4444; }
    .actions {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
    .btn-add-cart, .btn-whatsapp {
      flex: 1;
      min-width: 200px;
      padding: 16px 32px;
      border: none;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .btn-add-cart { background: #0095ff; color: white; }
    .btn-add-cart:hover:not(:disabled) { background: #0077cc; transform: translateY(-2px); }
    .btn-whatsapp { background: #25d366; color: white; }
    .btn-whatsapp:hover:not(:disabled) { background: #128c7e; transform: translateY(-2px); }
    .btn-add-cart:disabled, .btn-whatsapp:disabled { opacity: 0.5; cursor: not-allowed; }
    .loading-state, .error-state {
      text-align: center;
      padding: 80px 20px;
      color: #94a3b8;
    }
    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid #2a2a2a;
      border-top: 4px solid #0095ff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    .btn-primary {
      display: inline-block;
      background: #0095ff;
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: bold;
      margin-top: 20px;
    }

    @media (max-width: 960px) {
      .detail-grid { grid-template-columns: 1fr; gap: 40px; }
      .detail-info h1 { font-size: 28px; }
      .price { font-size: 32px; }
    }
    @media (max-width: 640px) {
      .actions { flex-direction: column; }
      .btn-add-cart, .btn-whatsapp { min-width: 100%; }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  product: any = null;
  loading = true;
  imageError = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productsService: ProductsService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef,
    private slugService: SlugService
  ) {}

  ngOnInit() {
    this.loadProduct();
  }

  private redirectToCorrectUrl() {
    if (!this.product) return;
    
    const currentSlug = this.route.snapshot.paramMap.get('slug');
    const correctSlug = this.slugService.generateSlug(this.product.name);
    
    if (currentSlug !== correctSlug) {
      this.router.navigate(['/product', this.product.id, correctSlug], {
        replaceUrl: true
      });
    }
  }

  async loadProduct() {
    this.loading = true;
    this.product = null;
    this.imageError = false;
    this.cdr.detectChanges();

    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);
    
    console.log('🔍 ID del producto desde URL:', id);

    if (!id) {
      this.router.navigate(['/shop']);
      return;
    }

    try {
      const { data, error } = await this.productsService.getProductById(id);
      console.log('📦 Resultado producto:', { data, error });
      
      if (error || !data) {
        console.error('❌ Error cargando producto:', error);
        this.product = null;
      } else {
        this.product = data;
        console.log('✅ Producto cargado:', this.product.name);
        this.redirectToCorrectUrl();
      }
    } catch (err) {
      console.error('❌ Excepción:', err);
      this.product = null;
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  getProductIcon(): string {
    const categoryId = this.product?.category_id || this.product?.categories?.id;
    const icons: any = { 1: '🎱', 2: '🔴', 3: '🔺', 4: '🟦', 5: '🧤', 6: '💼', 7: '🛠️' };
    return icons[categoryId] || '🎱';
  }

  async addToCart() {
    if (this.product) {
      await this.cartService.addToCart(this.product.id);
      alert('✅ Producto añadido al carrito');
    }
  }

  orderWhatsApp() {
    if (!this.product) return;
    const message = `¡Hola! Me interesa el producto: *${this.product.name}* por $${this.product.price.toLocaleString('es-CO')}. ¿Está disponible?`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/573012680659?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  }
}