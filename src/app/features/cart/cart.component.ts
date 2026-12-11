import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="cart-hero">
      <div class="hero-glow"></div>
      <div class="container hero-inner">
        <h1>🛒 Mi <span>Carrito</span></h1>
        <p>Revisa tus artículos y finaliza tu pedido al instante</p>
      </div>
    </section>

    <section class="cart-content">
      <div class="container">
        <div *ngIf="cartItems.length === 0" class="empty-cart">
          <div class="empty-orb">🎱</div>
          <p>Tu carrito está vacío</p>
          <a routerLink="/shop" class="btn-neon-pill">Explorar tienda →</a>
        </div>

        <div *ngIf="cartItems.length > 0" class="cart-layout">
          <div class="cart-items">
            <div class="cart-item" *ngFor="let item of cartItems">
              <div class="item-image">
                <img
                  *ngIf="item.product?.image_url && !item._imgError"
                  [src]="item.product.image_url"
                  [alt]="item.product?.name"
                  (error)="item._imgError = true">
                <div *ngIf="!item.product?.image_url || item._imgError" class="placeholder-icon">
                  {{ getProductIcon(item.product) }}
                </div>
              </div>

              <div class="item-info">
                <h3>{{ item.product?.name }}</h3>
                <p class="item-price">\${{ item.product?.price | number:'1.0-0' }} c/u</p>
              </div>

              <div class="item-controls">
                <div class="item-quantity">
                  <button type="button" (click)="updateQuantity(item, -1)" aria-label="Disminuir">-</button>
                  <span>{{ item.quantity }}</span>
                  <button type="button" (click)="updateQuantity(item, 1)" aria-label="Aumentar">+</button>
                </div>

                <div class="item-subtotal">
                  \${{ (item.product?.price * item.quantity) | number:'1.0-0' }}
                </div>

                <button class="btn-remove" type="button" (click)="removeItem(item.id!)" title="Eliminar">
                  🗑️
                </button>
              </div>
            </div>
          </div>

          <div class="cart-summary">
            <h3>Resumen del Pedido</h3>
            <div class="summary-row">
              <span>Subtotal</span>
              <span>\${{ cartTotal | number:'1.0-0' }}</span>
            </div>
            <div class="summary-row">
              <span>Envío</span>
              <span class="highlight-cyan">Por confirmar</span>
            </div>
            <div class="summary-row total">
              <span>Total</span>
              <span>\${{ cartTotal | number:'1.0-0' }}</span>
            </div>
            <button class="btn-whatsapp" type="button" (click)="sendWhatsAppOrder()">
              📞 Enviar pedido por WhatsApp
            </button>
            <p class="whatsapp-note">Atención personalizada directa en Valledupar y todo el país</p>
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

    /* ========== HERO ========== */
    .cart-hero {
      position: relative;
      overflow: hidden;
      background: linear-gradient(180deg, rgba(6, 11, 24, 0.95) 0%, rgba(3, 5, 10, 0.85) 100%);
      padding: 46px 0;
      text-align: center;
      border-bottom: 1px solid rgba(56, 189, 248, 0.25);
    }
    .hero-glow {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 35% 50%, rgba(0, 149, 255, 0.25), transparent 55%),
        radial-gradient(circle at 70% 50%, rgba(139, 92, 246, 0.22), transparent 55%);
      pointer-events: none;
    }
    .hero-inner {
      position: relative;
      z-index: 2;
    }
    .cart-hero h1 {
      color: #ffffff;
      font-size: clamp(30px, 4.5vw, 46px);
      font-weight: 900;
      font-style: italic;
      margin: 0 0 8px 0;
      text-shadow: 0 4px 18px rgba(0, 0, 0, 0.8);
    }
    .cart-hero h1 span {
      background: linear-gradient(90deg, #38bdf8, #0095ff, #a855f7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .cart-hero p {
      color: #94a3b8;
      font-size: 15px;
      margin: 0;
    }

    /* ========== CONTENIDO ========== */
    .cart-content {
      padding: 45px 0 85px;
      background: transparent;
      min-height: 55vh;
    }

    /* Carrito vacío */
    .empty-cart {
      max-width: 480px;
      margin: 20px auto;
      text-align: center;
      padding: 55px 28px;
      background: rgba(11, 18, 36, 0.78);
      backdrop-filter: blur(14px);
      border: 1px solid rgba(56, 189, 248, 0.3);
      border-radius: 22px;
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.7);
    }
    .empty-orb {
      width: 78px;
      height: 78px;
      margin: 0 auto 18px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, rgba(0, 149, 255, 0.3), rgba(139, 92, 246, 0.2));
      border: 1.5px solid rgba(56, 189, 248, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 38px;
      box-shadow: 0 0 28px rgba(0, 149, 255, 0.4);
    }
    .empty-cart p {
      color: #cbd5e1;
      font-size: 19px;
      font-weight: 700;
      margin: 0 0 24px 0;
    }
    .btn-neon-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 13px 30px;
      border-radius: 999px;
      background: linear-gradient(135deg, #0095ff, #2563eb);
      color: #ffffff;
      font-weight: 800;
      font-size: 14px;
      text-decoration: none;
      border: 1px solid #38bdf8;
      box-shadow: 0 0 22px rgba(0, 149, 255, 0.55);
      transition: all 0.25s ease;
    }
    .btn-neon-pill:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 32px rgba(56, 189, 248, 0.85);
    }

    /* Layout con productos */
    .cart-layout {
      display: grid;
      grid-template-columns: 1.85fr 1fr;
      gap: 28px;
      align-items: start;
    }
    .cart-item {
      display: grid;
      grid-template-columns: 88px 1fr auto;
      gap: 18px;
      align-items: center;
      background: linear-gradient(180deg, rgba(15, 24, 48, 0.85), rgba(8, 13, 28, 0.92));
      backdrop-filter: blur(12px);
      border: 1px solid rgba(56, 189, 248, 0.28);
      border-radius: 18px;
      padding: 18px;
      margin-bottom: 16px;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.6);
      transition: border-color 0.25s ease, transform 0.25s ease;
    }
    .cart-item:hover {
      border-color: #38bdf8;
      transform: translateY(-2px);
    }
    .item-image {
      width: 88px;
      aspect-ratio: 1 / 1;
      background: radial-gradient(circle, rgba(0, 149, 255, 0.22), rgba(5, 9, 20, 0.95));
      border: 1px solid rgba(56, 189, 248, 0.3);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .item-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
    .placeholder-icon {
      font-size: 40px;
    }
    .item-info h3 {
      color: #ffffff;
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 6px 0;
      line-height: 1.35;
    }
    .item-price {
      color: #38bdf8;
      font-weight: 700;
      font-size: 14px;
      margin: 0;
    }
    .item-controls {
      display: flex;
      align-items: center;
      gap: 18px;
    }
    .item-quantity {
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(5, 9, 20, 0.8);
      border: 1px solid rgba(56, 189, 248, 0.3);
      border-radius: 10px;
      padding: 4px 6px;
    }
    .item-quantity button {
      background: rgba(0, 149, 255, 0.2);
      color: #ffffff;
      border: 1px solid rgba(56, 189, 248, 0.35);
      width: 28px;
      height: 28px;
      border-radius: 7px;
      cursor: pointer;
      font-size: 16px;
      font-weight: 800;
      transition: all 0.2s ease;
    }
    .item-quantity button:hover {
      background: #0095ff;
    }
    .item-quantity span {
      color: #ffffff;
      min-width: 22px;
      text-align: center;
      font-weight: 800;
      font-size: 14px;
    }
    .item-subtotal {
      color: #ffffff;
      font-weight: 900;
      font-size: 18px;
      min-width: 90px;
      text-align: right;
      text-shadow: 0 0 12px rgba(0, 149, 255, 0.35);
    }
    .btn-remove {
      background: rgba(239, 68, 68, 0.14);
      border: 1px solid rgba(239, 68, 68, 0.35);
      border-radius: 10px;
      width: 36px;
      height: 36px;
      font-size: 16px;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .btn-remove:hover {
      background: rgba(239, 68, 68, 0.35);
      transform: scale(1.06);
    }

    /* Resumen */
    .cart-summary {
      background: linear-gradient(180deg, rgba(15, 24, 48, 0.88), rgba(7, 11, 24, 0.96));
      backdrop-filter: blur(14px);
      border: 1px solid rgba(139, 92, 246, 0.4);
      border-radius: 20px;
      padding: 26px;
      position: sticky;
      top: 120px;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.7), 0 0 24px rgba(139, 92, 246, 0.18);
    }
    .cart-summary h3 {
      color: #ffffff;
      font-size: 19px;
      font-weight: 800;
      margin: 0 0 20px 0;
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(56, 189, 248, 0.22);
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      color: #94a3b8;
      font-size: 14px;
      margin-bottom: 14px;
    }
    .highlight-cyan {
      color: #38bdf8;
      font-weight: 600;
    }
    .summary-row.total {
      color: #ffffff;
      font-size: 22px;
      font-weight: 900;
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid rgba(56, 189, 248, 0.25);
    }
    .btn-whatsapp {
      width: 100%;
      background: linear-gradient(135deg, #25d366, #128c7e);
      color: #ffffff;
      border: 1px solid rgba(74, 222, 128, 0.5);
      padding: 15px 18px;
      border-radius: 14px;
      font-size: 15px;
      font-weight: 800;
      cursor: pointer;
      margin-top: 18px;
      box-shadow: 0 8px 24px rgba(37, 211, 102, 0.35);
      transition: all 0.25s ease;
    }
    .btn-whatsapp:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 30px rgba(37, 211, 102, 0.55);
    }
    .whatsapp-note {
      text-align: center;
      color: #94a3b8;
      font-size: 12px;
      margin: 12px 0 0 0;
    }

    /* ========== RESPONSIVE TABLET Y MOBILE ========== */
    @media (max-width: 960px) {
      .cart-layout {
        grid-template-columns: 1fr;
      }
      .cart-summary {
        position: static;
      }
    }

    @media (max-width: 640px) {
      .cart-item {
        grid-template-columns: 72px 1fr;
        gap: 14px;
        padding: 14px;
      }
      .item-image {
        width: 72px;
      }
      .item-controls {
        grid-column: 1 / -1;
        justify-content: space-between;
        padding-top: 12px;
        border-top: 1px solid rgba(56, 189, 248, 0.14);
      }
      .item-subtotal {
        text-align: center;
        min-width: auto;
      }
    }
  `]
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  cartTotal = 0;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cartService.cartItems.subscribe(items => {
      this.cartItems = items;
      this.cartTotal = this.cartService.getCartTotal();
    });
  }

  updateQuantity(item: any, change: number) {
    const newQuantity = item.quantity + change;
    if (newQuantity > 0) {
      item.quantity = newQuantity;
      this.cartTotal = this.cartService.getCartTotal();
    }
  }

  async removeItem(itemId: number) {
    await this.cartService.removeFromCart(itemId);
  }

  getProductIcon(product: any): string {
    const categoryId = product?.category_id || product?.categories?.id;
    const icons: any = {
      1: '🎱',
      2: '🔴',
      3: '🔺',
      4: '🟦',
      5: '🧤',
      6: '💼',
      7: '🛠️'
    };
    return icons[categoryId] || '🎱';
  }

  sendWhatsAppOrder() {
    if (this.cartItems.length === 0) return;

    let message = '¡Hola! Quiero hacer el siguiente pedido:\n\n';
    
    this.cartItems.forEach((item, index) => {
      message += `${index + 1}. *${item.product?.name}* - ${item.quantity} x $${item.product?.price?.toLocaleString('es-CO')} = $${(item.product?.price * item.quantity).toLocaleString('es-CO')}\n`;
    });

    message += `\n*Total: $${this.cartTotal.toLocaleString('es-CO')}*\n\n¿Están disponibles estos productos?`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/573012680659?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  }
}