import { Component, OnInit, ElementRef, HostListener, ChangeDetectorRef } from '@angular/core';import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { ProductsService } from '../../../core/services/products.service';
import { SlugService } from '../../../core/services/slug.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="header-top">
        <div class="container top-inner">
          <div class="top-perks">
            <span>🚚 Envíos a todo Valledupar</span>
            <span>🔒 Compra segura</span>
          </div>
          <div class="header-top-right">
            <ng-container *ngIf="currentUser">
              <span class="user-greeting">Hola, {{ currentUser.email }}</span>
            </ng-container>
            <a routerLink="/cart" class="cart-icon desktop-cart" aria-label="Carrito">
              🛒 <span class="cart-count">{{ cartCount }}</span>
            </a>
          </div>
        </div>
      </div>

      <nav class="header-main">
        <div class="container main-inner">
          <a routerLink="/" class="logo">
            <div class="logo-icon">8</div>
            <div class="logo-text">
              <span class="logo-black">BLACK</span>
              <span class="logo-blue">POOL</span>
            </div>
          </a>

          <ul class="nav-menu">
            <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Inicio</a></li>
            <li><a routerLink="/shop" routerLinkActive="active">Tienda</a></li>
            <li><a routerLink="/categories" routerLinkActive="active">Categorías</a></li>
            <li><a routerLink="/events" routerLinkActive="active">Torneos</a></li>
            <li><a routerLink="/videos" routerLinkActive="active">Videos</a></li>
            <li><a routerLink="/contact" routerLinkActive="active">Contacto</a></li>
          </ul>

          <!-- ✅ BUSCADOR EN VIVO CON LISTA DESPLEGABLE -->
          <div class="search-wrapper">
            <div class="search-box">
              <input
                type="text"
                [(ngModel)]="searchTerm"
                (input)="onSearchInput()"
                (focus)="onSearchFocus()"
                placeholder="Buscar productos..."
                autocomplete="off">
              <button
                *ngIf="searchTerm"
                type="button"
                class="clear-btn"
                (click)="clearSearch()"
                aria-label="Limpiar búsqueda">
                ✕
              </button>
              <button type="button" aria-label="Buscar">🔍</button>
            </div>

            <!-- Dropdown de resultados -->
            <div class="search-dropdown" *ngIf="showDropdown && searchTerm.trim().length > 0">
              <div *ngIf="filteredProducts.length > 0; else noMatches">
                <a
                  *ngFor="let product of filteredProducts"
                  [routerLink]="getProductUrl(product)"
                  (click)="selectProduct()"
                  class="search-item">
                  <div class="search-thumb">
                    <img
                      *ngIf="product.image_url && !product._searchImgError"
                      [src]="product.image_url"
                      [alt]="product.name"
                      (error)="product._searchImgError = true">
                    <span *ngIf="!product.image_url || product._searchImgError" class="thumb-emoji">
                      {{ getProductIcon(product) }}
                    </span>
                  </div>
                  <div class="search-meta">
                    <span class="search-name">{{ product.name }}</span>
                    <span class="search-price">\${{ product.price | number:'1.0-0' }}</span>
                  </div>
                  <span class="search-arrow">→</span>
                </a>
              </div>

              <ng-template #noMatches>
                <div class="search-empty">
                  No se encontraron productos para "{{ searchTerm }}"
                </div>
              </ng-template>
            </div>
          </div>
        </div>
      </nav>
    </header>

    <!-- ✅ BOTÓN FLOTANTE ARRASTRABLE EN TABLET Y MOBILE -->
    <div
      class="floating-cart-btn"
      [class.dragging]="isDragging"
      [style.left.px]="posX"
      [style.top.px]="posY"
      (pointerdown)="onPointerDown($event)"
      (pointermove)="onPointerMove($event)"
      (pointerup)="onPointerUp($event)"
      (click)="onFloatingCartClick($event)"
      title="Arrastra para mover o toca para ver tu carrito">
      <span class="floating-cart-icon">🛒</span>
      <span class="floating-cart-badge">{{ cartCount }}</span>
    </div>
  `,
  styles: [`
    .header {
      background: rgba(5, 9, 20, 0.92);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      color: #ffffff;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      border-bottom: 1px solid rgba(56, 189, 248, 0.25);
      box-shadow: 0 10px 35px rgba(0, 0, 0, 0.85), 0 0 25px rgba(0, 149, 255, 0.15);
    }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .header-top {
      background: rgba(3, 6, 14, 0.95);
      padding: 5px 0;
      font-size: 11px;
      color: #94a3b8;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    .top-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .top-perks {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .header-top-right {
      display: flex;
      gap: 16px;
      align-items: center;
    }
    .user-greeting {
      color: #cbd5e1;
      max-width: 190px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .cart-icon {
      position: relative;
      font-size: 17px;
      color: #fff;
      text-decoration: none;
      padding-right: 6px;
    }
    .cart-count {
      position: absolute;
      top: -5px;
      right: -6px;
      background: linear-gradient(135deg, #0095ff, #8b5cf6);
      color: #ffffff;
      border-radius: 999px;
      min-width: 17px;
      height: 17px;
      padding: 0 4px;
      font-size: 10px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 12px rgba(0, 149, 255, 0.85);
    }
    .header-main {
      padding: 10px 0;
    }
    .main-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 18px;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      flex-shrink: 0;
    }
    .logo-icon {
      width: 40px;
      height: 40px;
      background: radial-gradient(circle at 32% 28%, #64748b 0%, #0f172a 45%, #020408 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      font-weight: 900;
      color: #ffffff;
      border: 2px solid #38bdf8;
      box-shadow: 0 0 18px rgba(0, 149, 255, 0.65), inset 0 0 8px rgba(255,255,255,0.4);
    }
    .logo-text {
      display: flex;
      flex-direction: column;
      line-height: 0.95;
    }
    .logo-black {
      color: #ffffff;
      font-size: 18px;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 1.5px;
    }
    .logo-blue {
      color: #0095ff;
      font-size: 18px;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 1.5px;
      text-shadow: 0 0 16px rgba(0, 149, 255, 0.7);
    }
    .nav-menu {
      display: flex;
      list-style: none;
      gap: 8px;
      margin: 0;
      padding: 0;
    }
    .nav-menu a {
      color: #cbd5e1;
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid transparent;
      transition: all 0.25s ease;
      white-space: nowrap;
      display: inline-block;
    }
    .nav-menu a:hover {
      color: #ffffff;
      border-color: rgba(56, 189, 248, 0.35);
      background: rgba(0, 149, 255, 0.12);
    }
    .nav-menu a.active {
      color: #ffffff;
      background: linear-gradient(135deg, #0095ff, #2563eb);
      border-color: #38bdf8;
      box-shadow: 0 0 20px rgba(0, 149, 255, 0.55);
    }

    /* ========== BUSCADOR Y DROPDOWN ========== */
    .search-wrapper {
      position: relative;
      flex-shrink: 0;
    }
    .search-box {
      display: flex;
      align-items: center;
      background: rgba(15, 23, 42, 0.88);
      border-radius: 999px;
      overflow: hidden;
      border: 1px solid rgba(56, 189, 248, 0.35);
      transition: all 0.25s ease;
    }
    .search-box:focus-within {
      border-color: #38bdf8;
      box-shadow: 0 0 18px rgba(0, 149, 255, 0.4);
    }
    .search-box input {
      background: transparent;
      border: none;
      color: #ffffff;
      padding: 7px 14px;
      width: 195px;
      font-size: 13px;
      outline: none;
    }
    .search-box input::placeholder { color: #64748b; }
    .search-box button {
      background: transparent;
      border: none;
      color: #38bdf8;
      padding: 7px 11px;
      cursor: pointer;
      font-size: 13px;
    }
    .search-box .clear-btn {
      color: #94a3b8;
      padding: 7px 4px;
      font-size: 12px;
    }
    .search-box .clear-btn:hover { color: #ffffff; }

    .search-dropdown {
      position: absolute;
      top: calc(100% + 10px);
      right: 0;
      width: 330px;
      max-height: 360px;
      overflow-y: auto;
      background: rgba(8, 13, 28, 0.96);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(56, 189, 248, 0.45);
      border-radius: 16px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.9), 0 0 25px rgba(0, 149, 255, 0.28);
      z-index: 1500;
      padding: 6px;
    }
    .search-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 10px;
      border-radius: 12px;
      text-decoration: none;
      color: #ffffff;
      border: 1px solid transparent;
      transition: all 0.2s ease;
    }
    .search-item:hover {
      background: rgba(0, 149, 255, 0.16);
      border-color: rgba(56, 189, 248, 0.4);
    }
    .search-thumb {
      width: 46px;
      height: 46px;
      flex-shrink: 0;
      border-radius: 10px;
      background: radial-gradient(circle, rgba(0, 149, 255, 0.25), rgba(5, 9, 20, 0.95));
      border: 1px solid rgba(56, 189, 248, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .search-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .thumb-emoji { font-size: 22px; }
    .search-meta {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .search-name {
      font-size: 13px;
      font-weight: 700;
      color: #f1f5f9;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .search-price {
      font-size: 13px;
      font-weight: 900;
      color: #38bdf8;
    }
    .search-arrow {
      color: #38bdf8;
      font-weight: 800;
      font-size: 14px;
    }
    .search-empty {
      padding: 18px 14px;
      text-align: center;
      color: #94a3b8;
      font-size: 13px;
    }

    /* ========== BOTÓN FLOTANTE ARRASTRABLE (TABLET Y MOBILE) ========== */
    .floating-cart-btn { display: none; }

    @media (max-width: 1024px) {
      .top-perks span:last-child { display: none; }
      .nav-menu { gap: 4px; }
      .nav-menu a { padding: 6px 10px; font-size: 12px; }
      .search-box input { width: 140px; }

      .floating-cart-btn {
        position: fixed;
        z-index: 1200;
        width: 58px;
        height: 58px;
        border-radius: 50%;
        background: radial-gradient(circle at 30% 30%, #1e293b, #060b18);
        border: 2px solid #38bdf8;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.75),
          0 0 24px rgba(0, 149, 255, 0.65),
          inset 0 0 14px rgba(139, 92, 246, 0.45);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
        user-select: none;
        touch-action: none;
        transition: transform 0.15s ease, box-shadow 0.2s ease;
      }
      .floating-cart-btn.dragging {
        cursor: grabbing;
        transform: scale(1.1);
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.85), 0 0 36px rgba(139, 92, 246, 0.9);
      }
      .floating-cart-icon {
        font-size: 23px;
        pointer-events: none;
      }
      .floating-cart-badge {
        position: absolute;
        top: -4px;
        right: -4px;
        min-width: 22px;
        height: 22px;
        padding: 0 5px;
        border-radius: 999px;
        background: linear-gradient(135deg, #0095ff, #8b5cf6);
        color: #ffffff;
        font-size: 11px;
        font-weight: 900;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2px solid #050914;
        box-shadow: 0 0 14px rgba(0, 149, 255, 0.9);
        pointer-events: none;
      }
    }

    @media (max-width: 767px) {
      .header-top { display: none; }
      .header-main { padding: 8px 0; }
      .main-inner { flex-wrap: wrap; gap: 8px; }
      .logo-icon { width: 34px; height: 34px; font-size: 15px; }
      .logo-black, .logo-blue { font-size: 15px; }
      .search-wrapper { order: 2; flex: 1; min-width: 150px; }
      .search-box input { width: 100%; padding: 6px 12px; font-size: 12px; }
      .search-dropdown {
        width: calc(100vw - 24px);
        right: -10px;
      }
      .nav-menu {
        order: 3;
        width: 100%;
        justify-content: flex-start;
        overflow-x: auto;
        padding-bottom: 2px;
        gap: 6px;
        scrollbar-width: none;
      }
      .nav-menu::-webkit-scrollbar { display: none; }
    }
  `]
})
export class HeaderComponent implements OnInit {
  currentUser: any = null;
  cartCount = 0;

  // Buscador en vivo
  allProducts: any[] = [];
  filteredProducts: any[] = [];
  searchTerm = '';
  showDropdown = false;

  // Coordenadas iniciales botón flotante
  posX = typeof window !== 'undefined' ? window.innerWidth - 78 : 300;
  posY = typeof window !== 'undefined' ? window.innerHeight - 90 : 500;
  isDragging = false;
  private hasMoved = false;
  private offsetX = 0;
  private offsetY = 0;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private productsService: ProductsService,
    private slugService: SlugService,
    private router: Router,
    private elRef: ElementRef,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.cdr.detectChanges();
    });

    this.cartService.cartItems.subscribe(items => {
      this.cartCount = (items || []).reduce((count, item) => count + Number(item.quantity || 0), 0);
      this.cdr.detectChanges();
    });

    if (typeof window !== 'undefined') {
      this.posX = window.innerWidth - 76;
      this.posY = window.innerHeight - 88;
    }

    this.loadSearchCatalog();
  }

  async loadSearchCatalog() {
    try {
      const { data } = await this.productsService.getAllProducts();
      this.allProducts = Array.isArray(data) ? data : [];
    } catch (err) {
      console.error('❌ Error cargando catálogo para buscador:', err);
    }
  }

  onSearchFocus() {
    if (this.searchTerm.trim().length > 0) {
      this.showDropdown = true;
    }
    if (this.allProducts.length === 0) {
      this.loadSearchCatalog();
    }
  }

  onSearchInput() {
    const query = this.searchTerm.trim().toLowerCase();
    if (!query) {
      this.filteredProducts = [];
      this.showDropdown = false;
      return;
    }

    this.filteredProducts = this.allProducts
      .filter(p =>
        p.visible !== false && (
          p.name?.toLowerCase().includes(query) ||
          p.categories?.name?.toLowerCase().includes(query)
        )
      )
      .slice(0, 8);

    this.showDropdown = true;
  }

  selectProduct() {
    this.showDropdown = false;
    this.searchTerm = '';
  }

  clearSearch() {
    this.searchTerm = '';
    this.filteredProducts = [];
    this.showDropdown = false;
  }

  getProductUrl(product: any): string[] {
    const slug = this.slugService.generateSlug(product?.name || 'producto');
    return ['/product', product?.id, slug];
  }

  getProductIcon(product: any): string {
    const categoryId = product?.category_id || product?.categories?.id;
    const icons: any = { 1: '🎱', 2: '🔴', 3: '🔺', 4: '🟦', 5: '🧤', 6: '💼', 7: '🛠️' };
    return icons[categoryId] || '🎱';
  }

  // Cierra el desplegable al hacer clic fuera del header
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elRef.nativeElement.contains(event.target)) {
      this.showDropdown = false;
    }
  }

  // Arrastre del botón flotante
  onPointerDown(event: PointerEvent) {
    this.isDragging = true;
    this.hasMoved = false;
    this.offsetX = event.clientX - this.posX;
    this.offsetY = event.clientY - this.posY;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  onPointerMove(event: PointerEvent) {
    if (!this.isDragging) return;
    const newX = event.clientX - this.offsetX;
    const newY = event.clientY - this.offsetY;

    if (Math.abs(newX - this.posX) > 4 || Math.abs(newY - this.posY) > 4) {
      this.hasMoved = true;
    }

    const maxX = window.innerWidth - 66;
    const maxY = window.innerHeight - 66;
    this.posX = Math.max(10, Math.min(newX, maxX));
    this.posY = Math.max(60, Math.min(newY, maxY));
  }

  onPointerUp(event: PointerEvent) {
    this.isDragging = false;
    (event.currentTarget as HTMLElement).releasePointerCapture(event.pointerId);
  }

  onFloatingCartClick(event: Event) {
    if (this.hasMoved) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.router.navigate(['/cart']);
  }

  async logout() {
    await this.authService.signOut();
  }
}