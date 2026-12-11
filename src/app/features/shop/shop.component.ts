import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../core/services/products.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  template: `
    <section class="shop-hero">
      <div class="container">
        <h1>Tienda <span>Black Pool</span></h1>
        <p>Equipamiento profesional de billar, accesorios y más</p>
      </div>
    </section>

    <section class="shop-content">
      <div class="container">
        <div class="filters">
          <button
            type="button"
            class="filter-btn"
            [class.active]="selectedCategory === 'all'"
            (click)="filterByCategory('all')">
            Todos
          </button>
          <button
            type="button"
            class="filter-btn"
            *ngFor="let cat of categories"
            [class.active]="selectedCategory === cat.slug"
            (click)="filterByCategory(cat.slug)">
            {{ cat.name }}
          </button>
        </div>

        <div *ngIf="loading" class="state-message">
          <div class="spinner"></div>
          <p>Cargando productos...</p>
        </div>

        <div *ngIf="!loading && error" class="state-message error">
          <p>⚠️ {{ error }}</p>
          <button type="button" class="btn-primary" (click)="loadProducts()">Reintentar</button>
        </div>

        <div *ngIf="!loading && !error" class="products-grid">
          <app-product-card
            *ngFor="let product of filteredProducts"
            [product]="product">
          </app-product-card>
        </div>

        <div *ngIf="!loading && !error && filteredProducts.length === 0" class="no-results">
          <p>No se encontraron productos en esta categoría.</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .shop-hero {
      background: radial-gradient(circle at 70% 40%, rgba(0, 149, 255, 0.22), transparent 60%), linear-gradient(135deg, #05070b, #0c1829);
      padding: 46px 0;
      text-align: center;
      border-bottom: 1px solid rgba(56, 189, 248, 0.2);
    }
    .shop-hero h1 {
      color: #ffffff;
      font-size: clamp(30px, 4.5vw, 46px);
      font-weight: 900;
      font-style: italic;
      margin: 0 0 8px 0;
    }
    .shop-hero h1 span { color: #0095ff; }
    .shop-hero p { color: #94a3b8; font-size: 15px; margin: 0; }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .shop-content {
      padding: 36px 0 80px;
      background: #06090e;
      min-height: 55vh;
    }
    .filters {
      display: flex;
      gap: 10px;
      margin-bottom: 28px;
      flex-wrap: wrap;
    }
    .filter-btn {
      background: #101722;
      color: #e2e8f0;
      border: 1px solid rgba(148, 163, 184, 0.18);
      padding: 9px 18px;
      border-radius: 999px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 700;
      transition: all 0.25s ease;
    }
    .filter-btn:hover,
    .filter-btn.active {
      background: #0095ff;
      border-color: #0095ff;
      color: #ffffff;
      box-shadow: 0 0 18px rgba(0, 149, 255, 0.4);
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 18px;
    }
    .no-results, .state-message {
      text-align: center;
      color: #94a3b8;
      padding: 60px 0;
      font-size: 17px;
    }
    .state-message.error { color: #ef4444; }
    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #2a2a2a;
      border-top: 4px solid #0095ff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .btn-primary {
      background: #0095ff;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: bold;
      margin-top: 15px;
    }
    @media (max-width: 640px) {
      .products-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
      }
    }
  `]
})
export class ShopComponent implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  filteredProducts: any[] = [];
  selectedCategory = 'all';
  loading = true;
  error = '';

  constructor(
    private productsService: ProductsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadProducts();
    this.loadCategories();
  }

  async loadProducts() {
    this.loading = true;
    this.error = '';
    this.products = [];
    this.filteredProducts = [];
    this.cdr.detectChanges();

    try {
      const result = await this.productsService.getAllProducts();
      if (result.error) {
        this.error = 'No se pudieron cargar los productos.';
        console.error('❌ Error:', result.error);
      } else {
        const allProducts = Array.isArray(result.data) ? result.data : [];
        // Solo muestra los productos que no están ocultos en el dashboard
        this.products = allProducts.filter((p: any) => p.visible !== false);
        this.applyFilter();
      }
    } catch (err) {
      this.error = 'Error de conexión.';
      console.error('❌ Excepción:', err);
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  async loadCategories() {
    try {
      const result = await this.productsService.getCategories();
      this.categories = Array.isArray(result.data) ? result.data : [];
      this.cdr.detectChanges();
    } catch (err) {
      console.error('❌ Error categorías:', err);
    }
  }

  filterByCategory(slug: string) {
    this.selectedCategory = slug;
    this.applyFilter();
    this.cdr.detectChanges();
  }

  private applyFilter() {
    const visibleItems = this.products.filter((p: any) => p.visible !== false);
    if (this.selectedCategory === 'all') {
      this.filteredProducts = visibleItems;
    } else {
      this.filteredProducts = visibleItems.filter(
        (p: any) => p.categories?.slug === this.selectedCategory
      );
    }
  }
}