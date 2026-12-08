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
      <div class="container">
        <h1>🛒 Mi Carrito</h1>
      </div>
    </section>

    <section class="cart-content">
      <div class="container">
        <div *ngIf="cartItems.length === 0" class="empty-cart">
          <p>Tu carrito está vacío</p>
          <a routerLink="/shop" class="btn-primary">Ir a la tienda</a>
        </div>

        <div *ngIf="cartItems.length > 0" class="cart-layout">
          <div class="cart-items">
            <div class="cart-item" *ngFor="let item of cartItems">
              <div class="item-image">
                <div class="placeholder-icon">{{ getProductIcon(item.product) }}</div>
              </div>
              <div class="item-info">
                <h3>{{ item.product?.name }}</h3>
                <p class="item-price">\${{ item.product?.price | number:'1.0-0' }}</p>
              </div>
              <div class="item-quantity">
                <button type="button" (click)="updateQuantity(item, -1)">-</button>
                <span>{{ item.quantity }}</span>
                <button type="button" (click)="updateQuantity(item, 1)">+</button>
              </div>
              <div class="item-subtotal">
                \${{ (item.product?.price * item.quantity) | number:'1.0-0' }}
              </div>
              <button class="btn-remove" type="button" (click)="removeItem(item.id!)">🗑️</button>
            </div>
          </div>

          <div class="cart-summary">
            <h3>Resumen</h3>
            <div class="summary-row">
              <span>Subtotal</span>
              <span>\${{ cartTotal | number:'1.0-0' }}</span>
            </div>
            <div class="summary-row">
              <span>Envío</span>
              <span>Por confirmar</span>
            </div>
            <div class="summary-row total">
              <span>Total</span>
              <span>\${{ cartTotal | number:'1.0-0' }}</span>
            </div>
            <button class="btn-whatsapp" type="button" (click)="sendWhatsAppOrder()">
              📞 Enviar pedido por WhatsApp
            </button>
            <p class="whatsapp-note">Te atenderemos personalmente</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .cart-hero {
      background: linear-gradient(135deg, #0a0a0a, #1a1a2e);
      padding: 60px 0;
      text-align: center;
    }
    .cart-hero h1 {
      color: white;
      font-size: 48px;
      margin: 0;
    }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .cart-content {
      padding: 40px 0 80px;
      background: #0f0f0f;
      min-height: 400px;
    }
    .empty-cart {
      text-align: center;
      padding: 60px 0;
    }
    .empty-cart p {
      color: #999;
      font-size: 20px;
      margin-bottom: 20px;
    }
    .btn-primary {
      display: inline-block;
      background: #3b82f6;
      color: white;
      padding: 12px 30px;
      border-radius: 25px;
      text-decoration: none;
      font-weight: bold;
    }
    .cart-layout {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 30px;
    }
    .cart-item {
      display: grid;
      grid-template-columns: 80px 1fr auto auto auto;
      gap: 20px;
      align-items: center;
      background: #1a1a1a;
      border: 1px solid #2a2a2a;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 15px;
    }
    .item-image {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #0a0a0a, #1a1a2e);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .placeholder-icon {
      font-size: 40px;
    }
    .item-info h3 {
      color: white;
      font-size: 16px;
      margin: 0 0 5px 0;
    }
    .item-price {
      color: #3b82f6;
      font-weight: bold;
      margin: 0;
    }
    .item-quantity {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .item-quantity button {
      background: #2a2a2a;
      color: white;
      border: none;
      width: 30px;
      height: 30px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 16px;
    }
    .item-quantity span {
      color: white;
      min-width: 20px;
      text-align: center;
    }
    .item-subtotal {
      color: white;
      font-weight: bold;
      font-size: 18px;
    }
    .btn-remove {
      background: transparent;
      border: none;
      font-size: 20px;
      cursor: pointer;
    }
    .cart-summary {
      background: #1a1a1a;
      border: 1px solid #2a2a2a;
      border-radius: 12px;
      padding: 25px;
      height: fit-content;
      position: sticky;
      top: 20px;
    }
    .cart-summary h3 {
      color: white;
      margin: 0 0 20px 0;
      padding-bottom: 15px;
      border-bottom: 1px solid #2a2a2a;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      color: #999;
      margin-bottom: 12px;
    }
    .summary-row.total {
      color: white;
      font-size: 20px;
      font-weight: bold;
      margin-top: 15px;
      padding-top: 15px;
      border-top: 1px solid #2a2a2a;
    }
    .btn-whatsapp {
      width: 100%;
      background: #25d366;
      color: white;
      border: none;
      padding: 16px;
      border-radius: 12px;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      margin-top: 20px;
      transition: all 0.3s;
    }
    .btn-whatsapp:hover {
      background: #128c7e;
      transform: translateY(-2px);
    }
    .whatsapp-note {
      text-align: center;
      color: #999;
      font-size: 13px;
      margin: 12px 0 0 0;
    }

    @media (max-width: 960px) {
      .cart-layout {
        grid-template-columns: 1fr;
      }
      .cart-item {
        grid-template-columns: 60px 1fr;
        gap: 15px;
      }
      .item-quantity, .item-subtotal, .btn-remove {
        grid-column: 2;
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