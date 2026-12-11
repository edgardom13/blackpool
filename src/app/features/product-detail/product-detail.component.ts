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
          <!-- Imagen del producto con halo neón -->
          <div class="detail-image">
            <div class="pedestal-glow"></div>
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
            <div class="category-tag">{{ product.categories?.name || 'Producto Premium' }}</div>
            <h1>{{ product.name }}</h1>
            <p class="price">\${{ product.price | number:'1.0-0' }}</p>
            
            <div class="description">
              <h3>Descripción</h3>
              <p>{{ product.description || 'Equipamiento profesional de alto rendimiento seleccionado por Black Pool.' }}</p>
            </div>

            <div class="stock-info">
              <span class="stock-label">Disponibilidad:</span>
              <span class="stock-value" [class.in-stock]="product.stock > 0" [class.out-stock]="product.stock === 0">
                {{ product.stock > 0 ? '● ' + product.stock + ' unidades disponibles' : '● Agotado' }}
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
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .detail-hero {
      background: rgba(6, 11, 24, 0.85);
      padding: 18px 0;
      border-bottom: 1px solid rgba(56, 189, 248, 0.22);
    }
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #94a3b8;
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid rgba(56, 189, 248, 0.25);
      background: rgba(11, 18, 36, 0.6);
      transition: all 0.25s ease;
    }
    .back-link:hover {
      color: #ffffff;
      border-color: #38bdf8;
      box-shadow: 0 0 16px rgba(0, 149, 255, 0.35);
    }

    .detail-content {
      padding: 50px 0 85px;
      background: transparent;
      min-height: 60vh;
    }
    .detail-grid {
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      gap: 48px;
      align-items: center;
    }

    /* Imagen cuadrada con luz de escenario */
    .detail-image {
      position: relative;
      width: 100%;
      max-width: 540px;
      margin: 0 auto;
      aspect-ratio: 1 / 1;
      background: radial-gradient(circle at 50% 50%, rgba(0, 149, 255, 0.25) 0%, rgba(139, 92, 246, 0.16) 45%, rgba(6, 11, 24, 0.95) 85%);
      border-radius: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1.5px solid rgba(56, 189, 248, 0.38);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.75), 0 0 32px rgba(0, 149, 255, 0.25);
      overflow: hidden;
    }
    .pedestal-glow {
      position: absolute;
      bottom: 22px;
      width: 68%;
      height: 24px;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(56, 189, 248, 0.6), transparent 70%);
      filter: blur(6px);
      pointer-events: none;
    }
    .detail-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      transition: transform 0.4s ease;
    }
    .detail-image:hover img {
      transform: scale(1.04);
    }
    .image-placeholder {
      font-size: 135px;
      filter: drop-shadow(0 12px 24px rgba(0, 149, 255, 0.5));
    }

    /* Panel de información */
    .detail-info {
      color: #ffffff;
      background: linear-gradient(180deg, rgba(15, 24, 48, 0.82), rgba(7, 11, 24, 0.92));
      backdrop-filter: blur(14px);
      border: 1px solid rgba(56, 189, 248, 0.28);
      border-radius: 24px;
      padding: 36px;
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.65);
    }
    .category-tag {
      display: inline-block;
      background: linear-gradient(135deg, rgba(0, 149, 255, 0.22), rgba(139, 92, 246, 0.22));
      color: #38bdf8;
      border: 1px solid rgba(56, 189, 248, 0.45);
      padding: 6px 16px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      margin-bottom: 16px;
    }
    .detail-info h1 {
      font-size: clamp(26px, 3.5vw, 38px);
      font-weight: 900;
      font-style: italic;
      margin: 0 0 14px 0;
      line-height: 1.18;
    }
    .price {
      font-size: clamp(32px, 4vw, 44px);
      font-weight: 900;
      background: linear-gradient(90deg, #ffffff, #38bdf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin: 0 0 26px 0;
      filter: drop-shadow(0 0 18px rgba(0, 149, 255, 0.4));
    }
    .description {
      margin-bottom: 26px;
      padding-top: 20px;
      border-top: 1px solid rgba(56, 189, 248, 0.16);
    }
    .description h3 {
      font-size: 15px;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0 0 10px 0;
      color: #e2e8f0;
    }
    .description p {
      color: #94a3b8;
      font-size: 15px;
      line-height: 1.7;
      margin: 0;
    }
    .stock-info {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 28px;
      padding: 14px 18px;
      background: rgba(5, 9, 20, 0.75);
      border: 1px solid rgba(56, 189, 248, 0.22);
      border-radius: 14px;
    }
    .stock-label { color: #94a3b8; font-size: 14px; font-weight: 600; }
    .stock-value { font-weight: 800; font-size: 14px; }
    .stock-value.in-stock { color: #34d399; text-shadow: 0 0 12px rgba(52, 211, 153, 0.35); }
    .stock-value.out-stock { color: #f87171; }

    .actions {
      display: flex;
      gap: 14px;
      flex-wrap: wrap;
    }
    .btn-add-cart, .btn-whatsapp {
      flex: 1;
      min-width: 190px;
      padding: 15px 24px;
      border-radius: 14px;
      font-size: 15px;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .btn-add-cart {
      background: linear-gradient(135deg, #0095ff, #2563eb);
      color: #ffffff;
      border: 1px solid #38bdf8;
      box-shadow: 0 8px 24px rgba(0, 149, 255, 0.4);
    }
    .btn-add-cart:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 32px rgba(56, 189, 248, 0.7);
    }
    .btn-whatsapp {
      background: linear-gradient(135deg, #25d366, #128c7e);
      color: #ffffff;
      border: 1px solid rgba(74, 222, 128, 0.5);
      box-shadow: 0 8px 24px rgba(37, 211, 102, 0.3);
    }
    .btn-whatsapp:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 30px rgba(37, 211, 102, 0.55);
    }
    .btn-add-cart:disabled, .btn-whatsapp:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .loading-state, .error-state {
      text-align: center;
      padding: 80px 20px;
      color: #94a3b8;
    }
    .spinner {
      width: 48px;
      height: 48px;
      border: 4px solid rgba(56, 189, 248, 0.2);
      border-top-color: #38bdf8;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .btn-primary {
      display: inline-block;
      background: linear-gradient(135deg, #0095ff, #2563eb);
      color: #ffffff;
      padding: 12px 26px;
      border-radius: 999px;
      text-decoration: none;
      font-weight: 800;
      margin-top: 16px;
      border: 1px solid #38bdf8;
    }

    @media (max-width: 960px) {
      .detail-grid {
        grid-template-columns: 1fr;
        gap: 32px;
      }
      .detail-info {
        padding: 26px;
      }
    }
    @media (max-width: 640px) {
      .detail-info { padding: 22px 18px; }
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

    if (!id) {
      this.router.navigate(['/shop']);
      return;
    }

    try {
      const { data, error } = await this.productsService.getProductById(id);
      if (error || !data) {
        this.product = null;
      } else {
        this.product = data;
        this.redirectToCorrectUrl();
      }
    } catch (err) {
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