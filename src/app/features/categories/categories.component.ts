import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="categories-hero">
      <div class="container">
        <h1>Nuestras <span>Categorías</span></h1>
        <p>Explora todo nuestro catálogo por tipo de producto</p>
      </div>
    </section>

    <section class="categories-content">
      <div class="container">
        <!-- Loading -->
        <div *ngIf="loading" class="state-message">
          <div class="spinner"></div>
          <p>Cargando categorías...</p>
        </div>

        <!-- Grid de categorías -->
        <div *ngIf="!loading" class="categories-grid">
          <div class="category-card" *ngFor="let category of categories">
            <div class="category-icon">{{ getCategoryIcon(category.slug) }}</div>
            <h3>{{ category.name }}</h3>
            <p class="category-count">{{ getCategoryProductCount(category.id) }} productos</p>
            <a [routerLink]="['/shop']" [queryParams]="{category: category.slug}" class="category-link">
              Ver productos →
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .categories-hero {
      background: radial-gradient(circle at 70% 40%, rgba(0, 149, 255, 0.22), transparent 60%), linear-gradient(135deg, #05070b, #0c1829);
      padding: 56px 0;
      text-align: center;
      border-bottom: 1px solid rgba(56, 189, 248, 0.14);
    }
    .categories-hero h1 {
      color: #ffffff;
      font-size: clamp(32px, 4.5vw, 48px);
      font-weight: 900;
      font-style: italic;
      margin: 0 0 10px 0;
    }
    .categories-hero h1 span { color: #0095ff; }
    .categories-hero p { color: #94a3b8; font-size: 16px; margin: 0; }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .categories-content {
      padding: 60px 0 80px;
      background: #06090e;
      min-height: 60vh;
    }
    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }
    .category-card {
      background: #101722;
      border: 1px solid rgba(148, 163, 184, 0.15);
      border-radius: 16px;
      padding: 40px 30px;
      text-align: center;
      transition: all 0.3s ease;
    }
    .category-card:hover {
      transform: translateY(-8px);
      border-color: #0095ff;
      box-shadow: 0 20px 40px rgba(0, 149, 255, 0.2);
    }
    .category-icon {
      font-size: 70px;
      margin-bottom: 20px;
    }
    .category-card h3 {
      color: #ffffff;
      font-size: 22px;
      font-weight: 800;
      margin: 0 0 10px 0;
    }
    .category-count {
      color: #94a3b8;
      font-size: 14px;
      margin: 0 0 20px 0;
    }
    .category-link {
      display: inline-block;
      color: #0095ff;
      text-decoration: none;
      font-weight: 700;
      font-size: 14px;
      transition: all 0.25s ease;
    }
    .category-link:hover {
      color: #38bdf8;
      transform: translateX(4px);
    }
    .state-message {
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

    @media (max-width: 768px) {
      .categories-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }
      .category-card {
        padding: 30px 20px;
      }
      .category-icon {
        font-size: 50px;
      }
    }
  `]
})
export class CategoriesComponent implements OnInit {
  categories: any[] = [];
  products: any[] = [];
  loading = true;

  constructor(
    private productsService: ProductsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
  }

  async loadCategories() {
    try {
      const result = await this.productsService.getCategories();
      this.categories = Array.isArray(result.data) ? result.data : [];
      console.log('✅ Categorías cargadas:', this.categories.length);
    } catch (err) {
      console.error('❌ Error categorías:', err);
    }
  }

  async loadProducts() {
    try {
      const result = await this.productsService.getAllProducts();
      this.products = Array.isArray(result.data) ? result.data : [];
      this.loading = false;
      this.cdr.detectChanges();
    } catch (err) {
      console.error('❌ Error productos:', err);
      this.loading = false;
      this.cdr.detectChanges();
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

  getCategoryProductCount(categoryId: number): number {
    return this.products.filter(p => p.category_id === categoryId).length;
  }
}