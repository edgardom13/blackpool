import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { AuthService } from './auth.service';
import { ProductsService } from './products.service';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id?: number | string;
  product_id: number;
  quantity: number;
  product?: any;
}

const GUEST_CART_KEY = 'blackpool_guest_cart_v1';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems$ = new BehaviorSubject<CartItem[]>([]);
  cartItems = this.cartItems$.asObservable();
  private currentUserId: string | null = null;

  constructor(
    private supabaseService: SupabaseService,
    private authService: AuthService,
    private productsService: ProductsService
  ) {
    this.authService.currentUser$.subscribe(async (user) => {
      this.currentUserId = user?.id || null;
      await this.refreshCart();
    });
  }

  private readGuestCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(GUEST_CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private writeGuestCart(items: CartItem[]) {
    try {
      localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
    } catch (err) {
      console.error('❌ Error guardando carrito en localStorage:', err);
    }
  }

  async refreshCart() {
    if (this.currentUserId) {
      const supabase = this.supabaseService.getClient();
      const { data, error } = await supabase
        .from('cart_items')
        .select('*, product:products(*)')
        .eq('user_id', this.currentUserId);

      if (error) {
        console.error('❌ Error cargando carrito de Supabase:', error);
        return;
      }
      this.cartItems$.next(data || []);
    } else {
      this.cartItems$.next(this.readGuestCart());
    }
  }

  async addToCart(productId: number, quantity: number = 1) {
    const supabase = this.supabaseService.getClient();
    const { data: { user } } = await supabase.auth.getUser();
    const activeUserId = user?.id || this.currentUserId;

    if (activeUserId) {
      const { data: existing } = await supabase
        .from('cart_items')
        .select('*')
        .eq('user_id', activeUserId)
        .eq('product_id', productId)
        .maybeSingle();

      if (existing) {
        await supabase
          .from('cart_items')
          .update({ quantity: existing.quantity + quantity })
          .eq('id', existing.id);
      } else {
        await supabase
          .from('cart_items')
          .insert({ user_id: activeUserId, product_id: productId, quantity });
      }
      await this.refreshCart();
      return;
    }

    // Modo invitado: guarda en localStorage con datos completos del producto
    const guestItems = this.readGuestCart();
    const index = guestItems.findIndex(item => Number(item.product_id) === Number(productId));

    if (index > -1) {
      guestItems[index].quantity += quantity;
      if (!guestItems[index].product) {
        const { data: prod } = await this.productsService.getProductById(productId);
        guestItems[index].product = prod;
      }
    } else {
      const { data: prod } = await this.productsService.getProductById(productId);
      guestItems.push({
        id: `guest_${productId}_${Date.now()}`,
        product_id: productId,
        quantity,
        product: prod || { id: productId, name: 'Producto', price: 0 }
      });
    }

    this.writeGuestCart(guestItems);
    this.cartItems$.next(guestItems);
  }

  async removeFromCart(itemId: number | string) {
    if (this.currentUserId && typeof itemId === 'number') {
      const supabase = this.supabaseService.getClient();
      await supabase.from('cart_items').delete().eq('id', itemId);
      await this.refreshCart();
      return;
    }

    const updated = this.readGuestCart().filter(item => item.id !== itemId);
    this.writeGuestCart(updated);
    this.cartItems$.next(updated);
  }

  getCartTotal(): number {
    const items = this.cartItems$.value;
    return items.reduce((total, item) => {
      return total + ((item.product?.price || 0) * item.quantity);
    }, 0);
  }

  getCartCount(): number {
    return this.cartItems$.value.reduce((count, item) => count + item.quantity, 0);
  }
}