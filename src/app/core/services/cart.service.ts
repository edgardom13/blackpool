import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { AuthService } from './auth.service';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id?: number;
  product_id: number;
  quantity: number;
  product?: any;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems$ = new BehaviorSubject<CartItem[]>([]);
  cartItems = this.cartItems$.asObservable();

  constructor(
    private supabaseService: SupabaseService,
    private authService: AuthService
  ) {
    this.loadCart();
  }

  private async loadCart() {
    this.authService.currentUser$.subscribe(async (user) => {
      if (user) {
        const supabase = this.supabaseService.getClient();
        const { data } = await supabase
          .from('cart_items')
          .select('*, product:products(*)')
          .eq('user_id', user.id);
        this.cartItems$.next(data || []);
      } else {
        this.cartItems$.next([]);
      }
    });
  }

  async addToCart(productId: number, quantity: number = 1) {
    const supabase = this.supabaseService.getClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: existing } = await supabase
      .from('cart_items')
      .select('*')
      .eq('user_id', user.id)
      .eq('product_id', productId)
      .single();

    if (existing) {
      await supabase
        .from('cart_items')
        .update({ quantity: existing.quantity + quantity })
        .eq('id', existing.id);
    } else {
      await supabase
        .from('cart_items')
        .insert({ user_id: user.id, product_id: productId, quantity });
    }
    this.loadCart();
  }

  async removeFromCart(itemId: number) {
    const supabase = this.supabaseService.getClient();
    await supabase.from('cart_items').delete().eq('id', itemId);
    this.loadCart();
  }

  getCartTotal(): number {
    const items = this.cartItems$.value;
    return items.reduce((total, item) => {
      return total + (item.product?.price * item.quantity || 0);
    }, 0);
  }

  getCartCount(): number {
    return this.cartItems$.value.reduce((count, item) => count + item.quantity, 0);
  }
}


