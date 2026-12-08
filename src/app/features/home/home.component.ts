import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="title-black">BLACK</span>
          <span class="title-blue">POOL</span>
        </h1>
        <p class="hero-subtitle">JUEGA. MEJORA. DISFRUTA.</p>
        <a routerLink="/shop" class="btn-primary">Comprar ahora →</a>
      </div>
      <div class="hero-image">
        <div class="ball-8">8</div>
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

    <!-- Banner -->
    <section class="banner">
      <div class="banner-content">
        <h2>TODO PARA TU <span class="blue">PASIÓN</span><br>POR EL <span class="blue">BILLAR</span></h2>
        <a routerLink="/shop" class="btn-outline">Explora la tienda →</a>
      </div>
      <div class="banner-ball">
        <div class="ball-8-large">8</div>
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
          <div class="social-links">
            <span>Síguenos en nuestras redes</span>
            <a href="#">📷</a>
            <a href="#">🎵</a>
            <a href="#">▶️</a>
            <a href="#">📘</a>
          </div>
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
    .hero {
      position: relative;
      height: 500px;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%);
      display: flex;
      align-items: center;
      overflow: hidden;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 70% 50%, rgba(59, 130, 246, 0.1), transparent);
    }
    .hero-content {
      position: relative;
      z-index: 2;
      padding: 0 100px;
      max-width: 600px;
    }
    .hero-title {
      font-size: 80px;
      font-weight: 900;
      margin: 0;
      line-height: 1;
      display: flex;
      flex-direction: column;
    }
    .title-black { color: white; font-style: italic; }
    .title-blue { color: #3b82f6; font-style: italic; }
    .hero-subtitle {
      color: #ccc;
      font-size: 20px;
      margin: 20px 0 30px;
      letter-spacing: 3px;
    }
    .btn-primary {
      display: inline-block;
      background: #3b82f6;
      color: white;
      padding: 15px 30px;
      border-radius: 30px;
      text-decoration: none;
      font-weight: bold;
      transition: all 0.3s;
      border: none;
      cursor: pointer;
    }
    .btn-primary:hover {
      background: #2563eb;
      transform: scale(1.05);
    }
    .hero-image {
      position: absolute;
      right: 100px;
      top: 50%;
      transform: translateY(-50%);
    }
    .ball-8 {
      width: 200px;
      height: 200px;
      background: radial-gradient(circle at 30% 30%, #444, #000);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 80px;
      font-weight: bold;
      color: white;
      box-shadow: 0 20px 60px rgba(0,0,0,0.5);
    }
    .categories {
      padding: 60px 0;
      background: #0a0a0a;
    }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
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
    .category-icon {
      font-size: 40px;
      margin-bottom: 10px;
    }
    .featured {
      padding: 60px 0;
      background: #0f0f0f;
    }
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 40px;
    }
    .section-title {
      color: white;
      font-size: 28px;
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
    .banner {
      background: linear-gradient(135deg, #0a0a0a, #1a1a2e);
      padding: 80px 100px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      overflow: hidden;
    }
    .banner::before {
      content: '';
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: 400px;
      background: radial-gradient(circle, rgba(59, 130, 246, 0.2), transparent);
    }
    .banner-content h2 {
      color: white;
      font-size: 48px;
      font-weight: 900;
      margin: 0 0 30px 0;
      line-height: 1.2;
    }
    .banner-content .blue { color: #3b82f6; }
    .banner-ball { position: relative; z-index: 2; }
    .ball-8-large {
      width: 150px;
      height: 150px;
      background: radial-gradient(circle at 30% 30%, #444, #000);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 60px;
      font-weight: bold;
      color: white;
      box-shadow: 0 0 60px rgba(59, 130, 246, 0.5);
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
    .social-links {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .social-links span { color: #999; font-size: 14px; }
    .social-links a { font-size: 20px; text-decoration: none; }

    @media (max-width: 1024px) {
      .categories-grid { grid-template-columns: repeat(4, 1fr); }
      .hero-content { padding: 0 40px; }
      .hero-title { font-size: 60px; }
      .banner { padding: 60px 40px; }
      .banner-content h2 { font-size: 36px; }
    }
    @media (max-width: 768px) {
      .categories-grid { grid-template-columns: repeat(3, 1fr); }
      .features-grid { grid-template-columns: repeat(2, 1fr); }
      .community-grid { grid-template-columns: repeat(3, 1fr); }
      .hero-image { display: none; }
      .hero-content { padding: 0 20px; text-align: center; }
    }
  `]
})
export class HomeComponent implements OnInit {
  featuredProducts: any[] = [];
  categories: any[] = [];
  loadingProducts = true;
  productsError = '';
  communityEmojis = ['🎱', '🎯', '🏆', '🎲', '🎪', '🎭'];

  constructor(
    private productsService: ProductsService,
    private cdr: ChangeDetectorRef   // ✅ Inyectamos el detector de cambios
  ) {}

  ngOnInit() {
    this.loadFeaturedProducts();
    this.loadCategories();
  }

  async loadFeaturedProducts() {
    this.loadingProducts = true;
    this.productsError = '';
    this.featuredProducts = [];
    this.cdr.detectChanges(); // ✅ Fuerza a dibujar el spinner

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
      this.cdr.detectChanges(); // ✅ Fuerza a dibujar los productos YA
    }
  }

  async loadCategories() {
    try {
      const result = await this.productsService.getCategories();
      this.categories = Array.isArray(result.data) ? result.data : [];
      console.log('✅ Categorías cargadas:', this.categories.length);
      this.cdr.detectChanges(); // ✅ Fuerza a dibujar las categorías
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