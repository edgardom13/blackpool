import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="header-top">
        <div class="container top-inner">
          <div class="top-perks">
            <span>🚚 Envíos a todo Valledupar</span>
            <span>🔒 Compra segura</span>
          </div>
          <div class="header-top-right">
            <ng-container *ngIf="currentUser; else loginLinks">
              <span class="user-greeting">Hola, {{ currentUser.email }}</span>
            </ng-container>
            <ng-template #loginLinks>
              
            </ng-template>
            <a routerLink="/cart" class="cart-icon">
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
            <li><a routerLink="/events" routerLinkActive="active">Eventos</a></li>
            <li><a routerLink="/videos" routerLinkActive="active">Videos</a></li>
            <li><a routerLink="/contact" routerLinkActive="active">Contacto</a></li>
          </ul>

          <div class="search-box">
            <input type="text" placeholder="Buscar productos...">
            <button type="button" aria-label="Buscar">🔍</button>
          </div>
        </div>
      </nav>
    </header>
  `,
  styles: [`
    .header {
      background: rgba(6, 9, 14, 0.98);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      color: #ffffff;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      border-bottom: 1px solid rgba(56, 189, 248, 0.16);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.65);
    }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .header-top {
      background: #090d14;
      padding: 8px 0;
      font-size: 12px;
      color: #9fb0c7;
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
      flex-wrap: wrap;
    }
    .header-top-right {
      display: flex;
      gap: 16px;
      align-items: center;
      flex-shrink: 0;
    }
    .user-greeting {
      color: #cbd5e1;
      max-width: 180px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .header-top-right a {
      color: #e2e8f0;
      text-decoration: none;
      cursor: pointer;
      transition: color 0.25s ease;
      white-space: nowrap;
    }
    .header-top-right a:hover {
      color: #38bdf8;
    }
    .cart-icon {
      position: relative;
      font-size: 18px;
      padding-right: 4px;
    }
    .cart-count {
      position: absolute;
      top: -7px;
      right: -6px;
      background: linear-gradient(135deg, #0095ff, #2563eb);
      color: #ffffff;
      border-radius: 999px;
      min-width: 18px;
      height: 18px;
      padding: 0 4px;
      font-size: 11px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 12px rgba(0, 149, 255, 0.7);
    }
    .header-main {
      padding: 14px 0;
    }
    .main-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 24px;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 11px;
      text-decoration: none;
      flex-shrink: 0;
    }
    .logo-icon {
      width: 46px;
      height: 46px;
      background: radial-gradient(circle at 32% 28%, #475569 0%, #0f172a 45%, #020408 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: 900;
      color: #ffffff;
      border: 2px solid #38bdf8;
      box-shadow: 0 0 18px rgba(0, 149, 255, 0.45);
    }
    .logo-text {
      display: flex;
      flex-direction: column;
      line-height: 0.95;
    }
    .logo-black {
      color: #ffffff;
      font-size: 20px;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 1.5px;
    }
    .logo-blue {
      color: #0095ff;
      font-size: 20px;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 1.5px;
      text-shadow: 0 0 14px rgba(0, 149, 255, 0.45);
    }
    .nav-menu {
      display: flex;
      list-style: none;
      gap: 28px;
      margin: 0;
      padding: 0;
    }
    .nav-menu a {
      color: #e2e8f0;
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      padding-bottom: 4px;
      border-bottom: 2px solid transparent;
      transition: all 0.25s ease;
      white-space: nowrap;
    }
    .nav-menu a:hover,
    .nav-menu a.active {
      color: #38bdf8;
      border-bottom-color: #38bdf8;
    }
    .search-box {
      display: flex;
      align-items: center;
      background: #101722;
      border-radius: 999px;
      overflow: hidden;
      border: 1px solid rgba(148, 163, 184, 0.22);
      transition: border-color 0.25s ease, box-shadow 0.25s ease;
      flex-shrink: 0;
    }
    .search-box:focus-within {
      border-color: #0095ff;
      box-shadow: 0 0 0 3px rgba(0, 149, 255, 0.18);
    }
    .search-box input {
      background: transparent;
      border: none;
      color: #ffffff;
      padding: 9px 14px;
      width: 190px;
      font-size: 13px;
      outline: none;
    }
    .search-box input::placeholder {
      color: #64748b;
    }
    .search-box button {
      background: transparent;
      border: none;
      color: #94a3b8;
      padding: 8px 13px;
      cursor: pointer;
      font-size: 14px;
    }

    @media (max-width: 1024px) {
      .top-perks span:last-child {
        display: none;
      }
      .nav-menu {
        gap: 16px;
      }
      .search-box input {
        width: 140px;
      }
    }

    @media (max-width: 767px) {
      .top-perks {
        display: none;
      }
      .top-inner {
        justify-content: flex-end;
      }
      .main-inner {
        flex-wrap: wrap;
        gap: 12px;
      }
      .logo-icon {
        width: 40px;
        height: 40px;
        font-size: 18px;
      }
      .logo-black, .logo-blue {
        font-size: 17px;
      }
      .nav-menu {
        order: 3;
        width: 100%;
        justify-content: flex-start;
        overflow-x: auto;
        padding-bottom: 4px;
        gap: 18px;
        scrollbar-width: none;
      }
      .nav-menu::-webkit-scrollbar {
        display: none;
      }
      .search-box {
        order: 2;
        flex: 1;
        min-width: 150px;
      }
      .search-box input {
        width: 100%;
        padding: 8px 12px;
      }
    }
  `]
})
export class HeaderComponent implements OnInit {
  currentUser: any = null;
  cartCount = 0;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.cartService.cartItems.subscribe(items => {
      this.cartCount = items.reduce((count, item) => count + item.quantity, 0);
    });
  }

  async logout() {
    await this.authService.signOut();
  }
}