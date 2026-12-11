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
    <!-- ✅ HERO CINEMATOGRÁFICO ESTILO BLACK POOL PREMIUM -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-energy-waves"></div>
      <div class="hero-overlay"></div>

      <div class="container hero-grid">
        <div class="hero-left">
          <h1 class="hero-title">
            <span class="title-black">BLACK</span>
            <span class="title-blue">POOL</span>
          </h1>
          <p class="hero-subtitle">JUEGA. MEJORA. DISFRUTA.</p>
        </div>

        <div class="hero-divider"></div>

        <div class="hero-right">
          <p class="hero-tagline-top">JUEGA CON</p>
          <h2 class="hero-tagline-highlight">PASIÓN</h2>
          <p class="hero-tagline-mid">Y DEMUESTRA</p>
          <h2 class="hero-tagline-highlight">TU NIVEL</h2>
          <a routerLink="/shop" class="btn-neon-pill">
            Pasión por el Billar <span>▶</span>
          </a>
        </div>
      </div>

      <div class="hero-floating-ball">
        <div class="ball-8-orb">8</div>
      </div>
    </section>

    <!-- ✅ BARRA DE ACCESOS RÁPIDOS / CATEGORÍAS CON BRILLO NEÓN -->
    <section class="quick-nav-section">
      <div class="container">
        <div class="quick-nav-dock">
          <a routerLink="/events" class="quick-card">
            <div class="quick-icon-box">⚔️</div>
            <span>Torneos</span>
          </a>
          <a routerLink="/shop" class="quick-card">
            <div class="quick-icon-box">🔴</div>
            <span>Tienda</span>
          </a>
          <a routerLink="/categories" class="quick-card">
            <div class="quick-icon-box">🏆</div>
            <span>Categorías</span>
          </a>
          <a routerLink="/videos" class="quick-card">
            <div class="quick-icon-box">🎥</div>
            <span>Videos</span>
          </a>
          <a *ngFor="let category of categories | slice:0:3"
             [routerLink]="['/shop']"
             [queryParams]="{category: category.slug}"
             class="quick-card">
            <div class="quick-icon-box">{{ getCategoryIcon(category.slug) }}</div>
            <span>{{ category.name }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- ✅ PRODUCTOS DESTACADOS -->
    <section class="featured">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Productos Destacados</h2>
          <a routerLink="/shop" class="btn-outline-pill">Ver Todos →</a>
        </div>

        <div *ngIf="loadingProducts" class="state-message">
          <div class="spinner"></div>
          <p>Cargando productos...</p>
        </div>

        <div *ngIf="!loadingProducts && productsError" class="state-message error">
          <p>⚠️ {{ productsError }}</p>
          <button class="btn-neon-pill" (click)="loadFeaturedProducts()">Reintentar</button>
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

    <!-- ✅ CARRUSEL DE BANNERS DINÁMICO CON BOLA 8 LUMINOSA -->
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
          <div class="banner-energy-ring"></div>
          <div class="container banner-inner">
            <div class="banner-content">
              <h2>{{ banner.title }}<br><span class="blue">{{ banner.subtitle }}</span></h2>
              <a [routerLink]="banner.button_link || '/shop'" class="btn-neon-pill" *ngIf="banner.button_text">
                {{ banner.button_text }} <span>▶</span>
              </a>
            </div>
            <div class="banner-ball">
              <div class="ball-8-large">8</div>
            </div>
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

    <!-- ✅ BENEFICIOS CON HALOS NEÓN -->
    <section class="features">
      <div class="container">
        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-halo">🛡️</div>
            <h4>Compra Segura</h4>
            <p>Tus datos protegidos</p>
          </div>
          <div class="feature-item">
            <div class="feature-halo">🚚</div>
            <h4>Envíos a Todo el País</h4>
            <p>Rápido y confiable</p>
          </div>
          <div class="feature-item">
            <div class="feature-halo">🎧</div>
            <h4>Soporte Personalizado</h4>
            <p>Estamos para ayudarte</p>
          </div>
          <div class="feature-item">
            <div class="feature-halo">⭐</div>
            <h4>Clientes Felices</h4>
            <p>Miles de jugadores confían</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ✅ COMUNIDAD BLACK POOL -->
    <section class="community">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Comunidad Black Pool</h2>
        </div>
        <div class="community-dock">
          <div class="community-item" *ngFor="let emoji of communityEmojis">
            <div class="community-icon-glow">{{ emoji }}</div>
          </div>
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

    /* ========== HERO CINEMATOGRÁFICO ========== */
    .hero {
      position: relative;
      min-height: 560px;
      display: flex;
      align-items: center;
      overflow: hidden;
      background: #03050a;
      border-bottom: 1px solid rgba(56, 189, 248, 0.25);
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      background-image: url('src/assets/images/baner.png');
      background-size: cover;
      background-position: left center;
      background-repeat: no-repeat;
      z-index: 1;
    }
    .hero-energy-waves {
      position: absolute;
      inset: -10%;
      background:
        radial-gradient(ellipse at 65% 45%, rgba(0, 149, 255, 0.38) 0%, transparent 55%),
        radial-gradient(ellipse at 82% 55%, rgba(139, 92, 246, 0.35) 0%, transparent 55%);
      animation: energyWave 9s ease-in-out infinite;
      z-index: 2;
      pointer-events: none;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        rgba(3, 5, 10, 0.35) 0%,
        rgba(3, 5, 10, 0.78) 45%,
        rgba(5, 9, 22, 0.88) 100%
      );
      z-index: 2;
    }
    .hero-grid {
      position: relative;
      z-index: 3;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 32px;
      padding-top: 30px;
      padding-bottom: 50px;
    }
    .hero-left {
      text-align: right;
    }
    .hero-title {
      font-size: clamp(46px, 6.5vw, 82px);
      font-weight: 900;
      margin: 0;
      line-height: 0.92;
      display: flex;
      flex-direction: column;
      font-style: italic;
    }
    .title-black {
      background: linear-gradient(180deg, #ffffff 20%, #cbd5e1 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 4px 16px rgba(0, 0, 0, 0.9));
    }
    .title-blue {
      background: linear-gradient(180deg, #38bdf8 0%, #0095ff 60%, #2563eb 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 0 25px rgba(0, 149, 255, 0.75));
    }
    .hero-subtitle {
      color: #f8fafc;
      font-size: clamp(12px, 1.3vw, 15px);
      font-weight: 800;
      font-style: italic;
      letter-spacing: 2.5px;
      margin: 14px 0 0 0;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.95);
    }
    .hero-divider {
      width: 2px;
      height: 170px;
      background: linear-gradient(180deg, transparent, #38bdf8, #8b5cf6, transparent);
      transform: rotate(14deg);
      box-shadow: 0 0 14px rgba(56, 189, 248, 0.8);
    }
    .hero-right {
      text-align: left;
      max-width: 340px;
    }
    .hero-tagline-top, .hero-tagline-mid {
      color: #ffffff;
      font-size: clamp(16px, 2vw, 22px);
      font-weight: 900;
      font-style: italic;
      margin: 0;
      line-height: 1.1;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
    }
    .hero-tagline-highlight {
      font-size: clamp(32px, 4vw, 48px);
      font-weight: 900;
      font-style: italic;
      margin: 0 0 4px 0;
      line-height: 0.98;
      background: linear-gradient(90deg, #38bdf8, #0095ff, #8b5cf6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 0 18px rgba(0, 149, 255, 0.6));
    }
    .btn-neon-pill {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      margin-top: 18px;
      padding: 11px 26px;
      border-radius: 999px;
      background: rgba(10, 18, 38, 0.85);
      color: #ffffff;
      font-size: 14px;
      font-weight: 800;
      text-decoration: none;
      border: 1.5px solid #38bdf8;
      box-shadow: 0 0 22px rgba(0, 149, 255, 0.55), inset 0 0 12px rgba(139, 92, 246, 0.35);
      transition: all 0.3s ease;
      cursor: pointer;
    }
    .btn-neon-pill:hover {
      background: linear-gradient(135deg, #0095ff, #8b5cf6);
      transform: translateY(-2px) scale(1.03);
      box-shadow: 0 0 32px rgba(56, 189, 248, 0.85);
    }
    .hero-floating-ball {
      position: relative;
      z-index: 3;
      margin-right: 30px;
      animation: floatBall 5s ease-in-out infinite;
    }
    .ball-8-orb {
      width: 96px;
      height: 96px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 25%, #64748b 0%, #0f172a 45%, #020408 100%);
      border: 2px solid rgba(139, 92, 246, 0.7);
      box-shadow: 0 0 40px rgba(139, 92, 246, 0.65), 0 0 20px rgba(0, 149, 255, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 38px;
      font-weight: 900;
      color: #ffffff;
    }

    /* ========== BARRA DE ACCESOS RÁPIDOS NEÓN ========== */
    .quick-nav-section {
      position: relative;
      z-index: 5;
      margin-top: -36px;
      padding-bottom: 30px;
    }
    .quick-nav-dock {
      background: rgba(8, 13, 28, 0.82);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(56, 189, 248, 0.35);
      border-radius: 22px;
      padding: 18px 22px;
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 14px;
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.75), 0 0 30px rgba(0, 149, 255, 0.2);
    }
    .quick-card {
      background: linear-gradient(180deg, rgba(16, 26, 52, 0.85), rgba(8, 13, 28, 0.9));
      border: 1px solid rgba(139, 92, 246, 0.35);
      border-radius: 16px;
      padding: 16px 10px;
      text-align: center;
      text-decoration: none;
      color: #e2e8f0;
      font-size: 13px;
      font-weight: 700;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      transition: all 0.3s ease;
    }
    .quick-card:hover {
      transform: translateY(-5px);
      border-color: #38bdf8;
      color: #ffffff;
      box-shadow: 0 10px 25px rgba(0, 149, 255, 0.4), inset 0 0 15px rgba(139, 92, 246, 0.3);
    }
    .quick-icon-box {
      width: 48px;
      height: 48px;
      border-radius: 14px;
      background: radial-gradient(circle, rgba(0, 149, 255, 0.25), rgba(139, 92, 246, 0.15));
      border: 1px solid rgba(56, 189, 248, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      box-shadow: 0 0 16px rgba(0, 149, 255, 0.3);
    }

    /* ========== PRODUCTOS DESTACADOS ========== */
    .featured {
      padding: 45px 0 70px;
    }
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
      gap: 16px;
    }
    .section-title {
      color: #ffffff;
      font-size: clamp(22px, 3vw, 28px);
      font-weight: 800;
      margin: 0;
      border-left: 4px solid #38bdf8;
      padding-left: 14px;
      text-shadow: 0 0 16px rgba(56, 189, 248, 0.35);
    }
    .btn-outline-pill {
      color: #e2e8f0;
      text-decoration: none;
      background: rgba(11, 18, 36, 0.8);
      border: 1px solid rgba(56, 189, 248, 0.45);
      padding: 9px 20px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 700;
      transition: all 0.25s ease;
    }
    .btn-outline-pill:hover {
      background: #0095ff;
      color: #ffffff;
      box-shadow: 0 0 20px rgba(0, 149, 255, 0.6);
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
      gap: 22px;
    }

    /* ========== BANNER CARRUSEL ========== */
    .banner-carousel {
      position: relative;
      overflow: hidden;
      width: 100%;
      border-top: 1px solid rgba(56, 189, 248, 0.25);
      border-bottom: 1px solid rgba(139, 92, 246, 0.3);
    }
    .carousel-track {
      display: flex;
      transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .banner-slide {
      min-width: 100%;
      background-size: cover;
      background-position: center;
      position: relative;
      min-height: 360px;
      display: flex;
      align-items: center;
      padding: 50px 0;
    }
    .banner-bg-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(120deg, rgba(4, 7, 16, 0.92) 0%, rgba(11, 20, 48, 0.75) 55%, rgba(88, 28, 135, 0.45) 100%);
      z-index: 1;
    }
    .banner-inner {
      position: relative;
      z-index: 2;
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 24px;
    }
    .banner-content h2 {
      color: #ffffff;
      font-size: clamp(26px, 4.5vw, 50px);
      font-weight: 900;
      font-style: italic;
      margin: 0 0 18px 0;
      line-height: 1.08;
      text-transform: uppercase;
    }
    .banner-content .blue {
      background: linear-gradient(90deg, #38bdf8, #0095ff, #a855f7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .ball-8-large {
      width: clamp(95px, 13vw, 155px);
      height: clamp(95px, 13vw, 155px);
      background: radial-gradient(circle at 30% 25%, #64748b 0%, #0f172a 48%, #020408 100%);
      border-radius: 50%;
      border: 3px solid rgba(56, 189, 248, 0.65);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: clamp(38px, 5.5vw, 64px);
      font-weight: 900;
      color: #ffffff;
      box-shadow: 0 0 55px rgba(0, 149, 255, 0.65), 0 0 90px rgba(139, 92, 246, 0.45);
      animation: floatBall 6s ease-in-out infinite;
    }
    .carousel-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(8, 13, 28, 0.75);
      border: 1px solid rgba(56, 189, 248, 0.45);
      color: #fff;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      font-size: 26px;
      cursor: pointer;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.25s ease;
    }
    .arrow-left { left: 18px; }
    .arrow-right { right: 18px; }
    .carousel-arrow:hover {
      background: #0095ff;
      box-shadow: 0 0 20px rgba(0, 149, 255, 0.8);
    }
    .carousel-dots {
      position: absolute;
      bottom: 18px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 10px;
      z-index: 10;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.35);
      border: none;
      cursor: pointer;
    }
    .dot.active {
      background: #38bdf8;
      width: 28px;
      border-radius: 999px;
      box-shadow: 0 0 12px #38bdf8;
    }

    /* ========== FEATURES ========== */
    .features {
      padding: 55px 0;
      background: rgba(5, 9, 20, 0.7);
      border-bottom: 1px solid rgba(56, 189, 248, 0.15);
    }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }
    .feature-item {
      text-align: center;
      padding: 22px 16px;
      border-radius: 16px;
      background: rgba(11, 18, 36, 0.55);
      border: 1px solid rgba(56, 189, 248, 0.18);
      transition: transform 0.3s ease, border-color 0.3s ease;
    }
    .feature-item:hover {
      transform: translateY(-4px);
      border-color: #38bdf8;
    }
    .feature-halo {
      width: 58px;
      height: 58px;
      margin: 0 auto 14px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0, 149, 255, 0.25), rgba(139, 92, 246, 0.12));
      border: 1.5px solid rgba(56, 189, 248, 0.55);
      box-shadow: 0 0 22px rgba(0, 149, 255, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26px;
    }
    .feature-item h4 { margin: 0 0 6px 0; font-size: 16px; font-weight: 800; color: #fff; }
    .feature-item p { margin: 0; font-size: 13px; color: #94a3b8; }

    /* ========== COMUNIDAD ========== */
    .community {
      padding: 60px 0 75px;
    }
    .community-dock {
      background: rgba(8, 13, 28, 0.8);
      border: 1px solid rgba(139, 92, 246, 0.35);
      border-radius: 22px;
      padding: 24px;
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 18px;
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.7);
    }
    .community-item {
      aspect-ratio: 1;
      border-radius: 18px;
      background: linear-gradient(145deg, rgba(17, 27, 54, 0.9), rgba(8, 12, 24, 0.95));
      border: 1px solid rgba(56, 189, 248, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 42px;
      box-shadow: 0 0 24px rgba(0, 149, 255, 0.18);
      transition: all 0.3s ease;
    }
    .community-item:hover {
      transform: translateY(-6px) scale(1.03);
      border-color: #a855f7;
      box-shadow: 0 0 32px rgba(168, 85, 247, 0.45);
    }

    .state-message {
      text-align: center;
      padding: 50px 20px;
      color: #94a3b8;
    }
    .state-message.error { color: #ef4444; }
    .spinner {
      width: 42px;
      height: 42px;
      border: 4px solid rgba(56, 189, 248, 0.2);
      border-top-color: #38bdf8;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 16px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* ========== RESPONSIVE TABLET Y MOBILE ========== */
    @media (max-width: 1024px) {
      .hero-grid { justify-content: center; gap: 24px; }
      .hero-floating-ball { display: none; }
      .quick-nav-dock { grid-template-columns: repeat(4, 1fr); }
      .features-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 768px) {
      .hero { min-height: 440px; }
      .hero-overlay {
        background: linear-gradient(180deg, rgba(3, 5, 10, 0.65) 0%, rgba(3, 5, 10, 0.94) 100%);
      }
      .hero-grid {
        flex-direction: column;
        text-align: center;
        gap: 16px;
        padding-bottom: 60px;
      }
      .hero-left, .hero-right { text-align: center; }
      .hero-divider {
        width: 140px;
        height: 2px;
        transform: none;
      }
      .quick-nav-dock {
        grid-template-columns: repeat(3, 1fr);
        padding: 14px;
        gap: 10px;
      }
      .products-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }
      .banner-inner {
        flex-direction: column;
        text-align: center;
      }
      .community-dock {
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
        padding: 16px;
      }
    }

    @media (max-width: 480px) {
      .quick-nav-dock { grid-template-columns: repeat(2, 1fr); }
      .features-grid { grid-template-columns: 1fr; }
      .community-dock { grid-template-columns: repeat(2, 1fr); }
    }
  `]
})
export class HomeComponent implements OnInit, OnDestroy {
  featuredProducts: any[] = [];
  categories: any[] = [];
  loadingProducts = true;
  productsError = '';
  communityEmojis = ['🎱', '🎯', '🏆', '🎁', '🤝', '💬'];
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
    if (this.autoPlayInterval) clearInterval(this.autoPlayInterval);
  }

  async loadBanners() {
    try {
      const result = await this.productsService.getBanners();
      this.banners = Array.isArray(result.data) ? result.data : [];
      this.startAutoPlay();
      this.cdr.detectChanges();
    } catch (err) {
      console.error('❌ Error cargando banners:', err);
    }
  }

  startAutoPlay() {
    if (this.banners.length <= 1) return;
    this.autoPlayInterval = setInterval(() => this.nextSlide(), this.AUTO_PLAY_MS);
  }

  pauseAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }

  resumeAutoPlay() {
    if (!this.autoPlayInterval && this.banners.length > 1) this.startAutoPlay();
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
      } else {
        this.featuredProducts = Array.isArray(result.data) ? result.data : [];
      }
    } catch (err) {
      this.productsError = 'Error de conexión. Verifica tu internet.';
    } finally {
      this.loadingProducts = false;
      this.cdr.detectChanges();
    }
  }

  async loadCategories() {
    try {
      const result = await this.productsService.getCategories();
      this.categories = Array.isArray(result.data) ? result.data : [];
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