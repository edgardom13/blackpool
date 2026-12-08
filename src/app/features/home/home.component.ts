import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  template: `
    <!-- ✅ Hero con imagen de fondo local -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="title-black">BLACK</span>
          <span class="title-blue">POOL</span>
        </h1>
        <p class="hero-subtitle">JUEGA. MEJORA. DISFRUTA.</p>
        <a routerLink="/shop" class="btn-primary">Comprar ahora →</a>
      </div>
    </section>

    <!-- Categorías -->
    <section class="categories">
      <div class="container">
        <div class="categories-grid">
          <div class="category-card" *ngFor="let category of categories">
            <div class="category-icon">{{ getCategoryIcon(category.slug) }}</div>
            <span>{{ category.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Productos Destacados -->
    <section class="featured">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Productos Destacados</h2>
          <a routerLink="/shop" class="btn-outline">Ver todos →</a>
        </div>

        <div *ngIf="loadingProducts" class="state-message">
          <div class="spinner"></div>
          <p>Cargando productos...</p>
        </div>

        <div *ngIf="!loadingProducts && productsError" class="state-message error">
          <p>⚠️ {{ productsError }}</p>
          <button class="btn-primary" (click)="loadFeaturedProducts()">Reintentar</button>
        </div>

        <div *ngIf="!loadingProducts && !productsError" class="products-grid">
          <app-product-card 
            *ngFor="let product of featuredProducts" 
            [product]="product">
          </app-product-card>
        </div>

        <div *ngIf="!loadingProducts && !productsError && featuredProducts.length === 0" class="state-message">
          <p>No hay productos destacados disponibles.</p>
        </div>
      </div>
    </section>

    <!-- ✅ CARRUSEL DE BANNERS RESPONSIVE -->
    <section 
      class="banner-carousel"
      *ngIf="banners.length > 0"
      (mouseenter)="pauseAutoPlay()"
      (mouseleave)="resumeAutoPlay()">
      
      <div class="carousel-track" [style.transform]="'translateX(-' + (currentSlide * 100) + '%)'">
        <div 
          class="banner-slide"
          *ngFor="let banner of banners"
          [style.background-image]="banner.image_url ? 'url(' + banner.image_url + ')' : 'none'">
          <div class="banner-bg-overlay"></div>
          <div class="banner-content">
            <h2>{{ banner.title }}<br><span class="blue">{{ banner.subtitle }}</span></h2>
            <a [routerLink]="banner.button_link || '/shop'" class="btn-outline" *ngIf="banner.button_text">
              {{ banner.button_text }} →
            </a>
          </div>
          <div class="banner-ball">
            <div class="ball-8-large">8</div>
          </div>
        </div>
      </div>

      <button 
        type="button" 
        class="carousel-arrow arrow-left" 
        (click)="prevSlide()" 
        *ngIf="banners.length > 1"
        aria-label="Anterior">
        ‹
      </button>

      <button 
        type="button" 
        class="carousel-arrow arrow-right" 
        (click)="nextSlide()" 
        *ngIf="banners.length > 1"
        aria-label="Siguiente">
        ›
      </button>

      <div class="carousel-dots" *ngIf="banners.length > 1">
        <button 
          type="button"
          *ngFor="let banner of banners; let i = index"
          class="dot"
          [class.active]="i === currentSlide"
          (click)="goToSlide(i)"
          [attr.aria-label]="'Banner ' + (i + 1)">
        </button>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      <div class="container">
        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">🛡️</div>
            <h4>Compra Segura</h4>
            <p>Tus datos protegidos</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🚚</div>
            <h4>Envíos a Todo Valledupar</h4>
            <p>Rápido y confiable</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🎧</div>
            <h4>Soporte Personalizado</h4>
            <p>Estamos para ayudarte</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">⭐</div>
            <h4>Clientes Felices</h4>
            <p>Miles de jugadores confían</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Comunidad -->
    <section class="community">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Comunidad Black Pool</h2>
        </div>
        <div class="community-grid">
          <div class="community-item" *ngFor="let emoji of communityEmojis">
            <div class="community-placeholder">{{ emoji }}</div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* ========== HERO RESPONSIVE ========== */
    .hero {
      position: relative;
      height: 600px;
      display: flex;
      align-items: center;
      overflow: hidden;
      background: #05070b;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      background-image: url('src/assets/images/baner.png');
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      z-index: 1;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        rgba(5, 7, 11, 0.92) 0%,
        rgba(5, 7, 11, 0.75) 40%,
        rgba(5, 7, 11, 0.35) 70%,
        rgba(5, 7, 11, 0.15) 100%
      );
      z-index: 2;
    }
    .hero-content {
      position: relative;
      z-index: 3;
      padding: 0 100px;
      max-width: 700px;
    }
    .hero-title {
      font-size: clamp(48px, 8vw, 90px);
      font-weight: 900;
      margin: 0;
      line-height: 1;
      display: flex;
      flex-direction: column;
      text-shadow: 0 4px 24px rgba(0,0,0,0.8);
    }
    .title-black { color: white; font-style: italic; }
    .title-blue { 
      color: #0095ff; 
      font-style: italic; 
      text-shadow: 0 0 30px rgba(0, 149, 255, 0.6);
    }
    .hero-subtitle {
      color: #e2e8f0;
      font-size: clamp(14px, 2vw, 22px);
      margin: 24px 0 36px;
      letter-spacing: 4px;
      font-weight: 600;
      text-shadow: 0 2px 12px rgba(0,0,0,0.9);
    }
    .btn-primary {
      display: inline-block;
      background: linear-gradient(135deg, #0095ff, #2563eb);
      color: white;
      padding: 16px 36px;
      border-radius: 30px;
      text-decoration: none;
      font-weight: bold;
      font-size: 16px;
      transition: all 0.3s;
      border: none;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 149, 255, 0.4);
    }
    .btn-primary:hover {
      transform: translateY(-3px) scale(1.03);
      box-shadow: 0 12px 32px rgba(0, 149, 255, 0.6);
    }

    /* ========== CARRUSEL DE BANNERS RESPONSIVE ========== */
    .banner-carousel {
      position: relative;
      overflow: hidden;
      width: 100%;
      background: #0a0a0a;
    }
    .carousel-track {
      display: flex;
      transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
      width: 100%;
    }
    .banner-slide {
      min-width: 100%;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      padding: clamp(40px, 8vw, 100px) clamp(20px, 8vw, 100px);
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      min-height: clamp(280px, 40vw, 400px);
      box-sizing: border-box;
      gap: 24px;
    }
    .banner-bg-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(5, 7, 11, 0.92) 0%, rgba(5, 7, 11, 0.65) 50%, rgba(5, 7, 11, 0.4) 100%);
      z-index: 1;
    }
    .banner-content {
      position: relative;
      z-index: 2;
      flex: 1;
      min-width: 0;
    }
    .banner-content h2 {
      color: white;
      font-size: clamp(24px, 4.5vw, 52px);
      font-weight: 900;
      margin: 0 0 24px 0;
      line-height: 1.15;
      text-shadow: 0 4px 20px rgba(0,0,0,0.8);
      word-wrap: break-word;
    }
    .banner-content .blue { color: #0095ff; }
    .banner-ball { 
      position: relative; 
      z-index: 2;
      flex-shrink: 0;
    }
    .ball-8-large {
      width: clamp(80px, 12vw, 150px);
      height: clamp(80px, 12vw, 150px);
      background: radial-gradient(circle at 30% 30%, #444, #000);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: clamp(32px, 5vw, 60px);
      font-weight: bold;
      color: white;
      box-shadow: 0 0 60px rgba(59, 130, 246, 0.5);
    }

    /* Flechas del carrusel */
    .carousel-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(59, 130, 246, 0.3);
      color: white;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      font-size: 28px;
      line-height: 1;
      cursor: pointer;
      z-index: 10;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      padding-bottom: 4px;
    }
    .arrow-left { left: 24px; }
    .arrow-right { right: 24px; }
    .carousel-arrow:hover {
      background: #0095ff;
      border-color: #0095ff;
      transform: translateY(-50%) scale(1.1);
      box-shadow: 0 0 20px rgba(0, 149, 255, 0.6);
    }

    /* Puntos indicadores */
    .carousel-dots {
      position: absolute;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 10px;
      z-index: 10;
    }
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.35);
      border: none;
      cursor: pointer;
      padding: 0;
      transition: all 0.3s ease;
    }
    .dot:hover { background: rgba(255, 255, 255, 0.7); }
    .dot.active {
      background: #0095ff;
      width: 32px;
      border-radius: 6px;
      box-shadow: 0 0 12px rgba(0, 149, 255, 0.7);
    }

    /* ========== SECCIONES COMUNES ========== */
    .categories { padding: 60px 0; background: #0a0a0a; }
    .container { max-width: 1400px; margin: 0 auto; padding: 0 20px; }
    .categories-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 20px;
    }
    .category-card {
      background: #1a1a1a;
      border: 1px solid #2a2a2a;
      border-radius: 12px;
      padding: 30px 20px;
      text-align: center;
      color: white;
      cursor: pointer;
      transition: all 0.3s;
    }
    .category-card:hover {
      border-color: #3b82f6;
      transform: translateY(-5px);
    }
    .category-icon { font-size: 40px; margin-bottom: 10px; }
    .featured { padding: 60px 0; background: #0f0f0f; }
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 40px;
      gap: 16px;
      flex-wrap: wrap;
    }
    .section-title {
      color: white;
      font-size: clamp(22px, 3vw, 28px);
      margin: 0;
      border-left: 4px solid #3b82f6;
      padding-left: 15px;
    }
    .btn-outline {
      color: #3b82f6;
      text-decoration: none;
      border: 1px solid #3b82f6;
      padding: 10px 20px;
      border-radius: 25px;
      transition: all 0.3s;
      display: inline-block;
      font-size: 14px;
      white-space: nowrap;
    }
    .btn-outline:hover {
      background: #3b82f6;
      color: white;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 20px;
    }
    .state-message {
      text-align: center;
      padding: 60px 20px;
      color: #999;
      font-size: 16px;
    }
    .state-message.error { color: #ef4444; }
    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #2a2a2a;
      border-top: 4px solid #3b82f6;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .features {
      padding: 60px 0;
      background: #0a0a0a;
      border-top: 1px solid #222;
      border-bottom: 1px solid #222;
    }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }
    .feature-item {
      text-align: center;
      color: white;
      padding: 20px;
    }
    .feature-icon { font-size: 40px; margin-bottom: 15px; }
    .feature-item h4 { margin: 0 0 10px 0; font-size: 18px; }
    .feature-item p { color: #999; margin: 0; font-size: 14px; }
    .community { padding: 60px 0; background: #0f0f0f; }
    .community-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 15px;
    }
    .community-item {
      aspect-ratio: 1;
      background: #1a1a1a;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 40px;
      border: 1px solid #2a2a2a;
    }

    /* ============================================ */
    /* ✅ MEDIA QUERIES - TABLET (1024px y menos) */
    /* ============================================ */
    @media (max-width: 1024px) {
      .categories-grid { grid-template-columns: repeat(4, 1fr); }
      .hero-content { padding: 0 60px; }
      .banner-slide { gap: 16px; }
    }

    /* ============================================ */
    /* ✅ MEDIA QUERIES - TABLET PEQUEÑA (900px) */
    /* ============================================ */
    @media (max-width: 900px) {
      .hero { height: 500px; }
      .hero-content { padding: 0 40px; }
      
      /* Banner en columna */
      .banner-slide {
        flex-direction: column;
        align-items: flex-start;
        text-align: left;
        min-height: 320px;
        padding: 50px 40px;
      }
      .banner-ball {
        position: absolute;
        right: 24px;
        bottom: 60px;
        opacity: 0.85;
      }
      .ball-8-large {
        width: 90px;
        height: 90px;
        font-size: 36px;
      }
      .carousel-arrow { width: 42px; height: 42px; font-size: 24px; }
      .arrow-left { left: 12px; }
      .arrow-right { right: 12px; }
    }

    /* ============================================ */
    /* ✅ MEDIA QUERIES - MOBILE (768px y menos) */
    /* ============================================ */
    @media (max-width: 768px) {
      .categories-grid { grid-template-columns: repeat(3, 1fr); }
      .features-grid { grid-template-columns: repeat(2, 1fr); }
      .community-grid { grid-template-columns: repeat(3, 1fr); }

      /* Hero mobile */
      .hero { height: 420px; }
      .hero-content { padding: 0 24px; text-align: center; max-width: 100%; }
      .hero-title { font-size: 44px; }
      .hero-subtitle { font-size: 13px; letter-spacing: 2px; margin: 18px 0 24px; }
      .btn-primary { padding: 13px 28px; font-size: 14px; }
      .hero-overlay {
        background: linear-gradient(180deg, rgba(5,7,11,0.75) 0%, rgba(5,7,11,0.92) 100%);
      }

      /* Banner mobile */
      .banner-slide {
        padding: 40px 24px 70px 24px;
        min-height: 280px;
      }
      .banner-content h2 {
        font-size: 26px;
        margin-bottom: 18px;
      }
      .banner-content .btn-outline {
        padding: 8px 18px;
        font-size: 13px;
      }
      .banner-ball {
        right: 16px;
        bottom: 50px;
      }
      .ball-8-large {
        width: 70px;
        height: 70px;
        font-size: 28px;
      }

      /* Flechas más pequeñas y semi-transparentes */
      .carousel-arrow {
        width: 36px;
        height: 36px;
        font-size: 20px;
        background: rgba(0, 0, 0, 0.6);
      }
      .arrow-left { left: 8px; }
      .arrow-right { right: 8px; }

      /* Puntos más abajo para no tapar la bola */
      .carousel-dots { bottom: 14px; gap: 8px; }
      .dot { width: 10px; height: 10px; }
      .dot.active { width: 24px; }

      /* Productos en 2 columnas */
      .products-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
      }
    }

    /* ============================================ */
    /* ✅ MEDIA QUERIES - MOBILE PEQUEÑO (480px) */
    /* ============================================ */
    @media (max-width: 480px) {
      .hero { height: 380px; }
      .hero-title { font-size: 36px; }
      .hero-subtitle { font-size: 11px; letter-spacing: 1.5px; }
      .btn-primary { padding: 12px 24px; font-size: 13px; }

      .categories-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
      .category-card { padding: 20px 12px; }
      .category-icon { font-size: 32px; }

      .features-grid { grid-template-columns: 1fr; gap: 20px; }
      .community-grid { grid-template-columns: repeat(2, 1fr); }

      /* Banner muy pequeño */
      .banner-slide {
        padding: 32px 16px 60px 16px;
        min-height: 240px;
      }
      .banner-content h2 {
        font-size: 22px;
        margin-bottom: 14px;
      }
      .banner-ball { display: none; } /* Ocultar bola en pantallas muy chicas */
      
      .carousel-arrow {
        width: 32px;
        height: 32px;
        font-size: 18px;
      }

      .products-grid { grid-template-columns: 1fr; }
    }

    /* ============================================ */
    /* ✅ MEDIA QUERIES - MOBILE EXTRA PEQUEÑO (360px) */
    /* ============================================ */
    @media (max-width: 360px) {
      .hero { height: 340px; }
      .hero-title { font-size: 30px; }
      .banner-slide { padding: 28px 14px 56px 14px; min-height: 220px; }
      .banner-content h2 { font-size: 20px; }
    }
  `]
})
export class HomeComponent implements OnInit, OnDestroy {
  featuredProducts: any[] = [];
  categories: any[] = [];
  loadingProducts = true;
  productsError = '';
  communityEmojis = ['🎱', '🎯', '🏆', '🎲', '🎪', '🎭'];
  banners: any[] = [];

  currentSlide = 0;
  private autoPlayInterval: any = null;
  private readonly AUTO_PLAY_MS = 5000;

  constructor(
    private productsService: ProductsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadFeaturedProducts();
    this.loadCategories();
    this.loadBanners();
  }

  ngOnDestroy() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
  }

  async loadBanners() {
    try {
      const result = await this.productsService.getBanners();
      this.banners = Array.isArray(result.data) ? result.data : [];
      console.log('✅ Banners cargados:', this.banners.length);
      this.startAutoPlay();
      this.cdr.detectChanges();
    } catch (err) {
      console.error('❌ Error cargando banners:', err);
    }
  }

  startAutoPlay() {
    if (this.banners.length <= 1) return;
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, this.AUTO_PLAY_MS);
  }

  pauseAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }

  resumeAutoPlay() {
    if (!this.autoPlayInterval && this.banners.length > 1) {
      this.startAutoPlay();
    }
  }

  nextSlide() {
    if (this.banners.length === 0) return;
    this.currentSlide = (this.currentSlide + 1) % this.banners.length;
    this.cdr.detectChanges();
  }

  prevSlide() {
    if (this.banners.length === 0) return;
    this.currentSlide = (this.currentSlide - 1 + this.banners.length) % this.banners.length;
    this.cdr.detectChanges();
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.pauseAutoPlay();
    this.resumeAutoPlay();
    this.cdr.detectChanges();
  }

  async loadFeaturedProducts() {
    this.loadingProducts = true;
    this.productsError = '';
    this.featuredProducts = [];
    this.cdr.detectChanges();

    try {
      const result = await this.productsService.getFeaturedProducts();
      if (result.error) {
        this.productsError = 'No se pudieron cargar los productos. Intenta de nuevo.';
        console.error('❌ Error:', result.error);
      } else {
        this.featuredProducts = Array.isArray(result.data) ? result.data : [];
        console.log('✅ Productos cargados:', this.featuredProducts.length);
      }
    } catch (err) {
      this.productsError = 'Error de conexión. Verifica tu internet.';
      console.error('❌ Excepción:', err);
    } finally {
      this.loadingProducts = false;
      this.cdr.detectChanges();
    }
  }

  async loadCategories() {
    try {
      const result = await this.productsService.getCategories();
      this.categories = Array.isArray(result.data) ? result.data : [];
      console.log('✅ Categorías cargadas:', this.categories.length);
      this.cdr.detectChanges();
    } catch (err) {
      console.error('❌ Error cargando categorías:', err);
    }
  }

  getCategoryIcon(slug: string): string {
    const icons: any = {
      tacos: '🎱',
      bolas: '🔴',
      triangulos: '🔺',
      tiza: '🟦',
      guantes: '🧤',
      estuches: '💼',
      accesorios: '🛠️'
    };
    return icons[slug] || '🎱';
  }
}