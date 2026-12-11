import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private productsCache$ = new BehaviorSubject<any[] | null>(null);
  private categoriesCache$ = new BehaviorSubject<any[] | null>(null);
  private loadingProductsPromise: Promise<{ data: any[]; error: any }> | null = null;
  private loadingCategoriesPromise: Promise<{ data: any[]; error: any }> | null = null;

  constructor(private supabaseService: SupabaseService) {
    // Precarga silenciosa al iniciar el servicio
    this.preloadCatalog();
  }

  async preloadCatalog() {
    await Promise.all([
      this.getAllProducts(),
      this.getCategories()
    ]);
  }

  async getAllProducts(forceRefresh: boolean = false) {
    if (!forceRefresh && this.productsCache$.value !== null) {
      return { data: this.productsCache$.value, error: null };
    }

    if (this.loadingProductsPromise && !forceRefresh) {
      return this.loadingProductsPromise;
    }

    this.loadingProductsPromise = (async () => {
      const supabase = this.supabaseService.getClient();
      const { data, error } = await supabase
        .from('products')
        .select('*, categories(name, slug)');

      const list = data || [];
      if (!error) {
        this.productsCache$.next(list);
      }
      this.loadingProductsPromise = null;
      return { data: list, error };
    })();

    return this.loadingProductsPromise;
  }

  async getFeaturedProducts(forceRefresh: boolean = false) {
    const { data, error } = await this.getAllProducts(forceRefresh);
    if (error) {
      return { data: [], error };
    }

    const featured = data
      .filter((p: any) => p.is_featured === true && p.visible !== false)
      .slice(0, 6);

    return { data: featured, error: null };
  }

  async getCategories(forceRefresh: boolean = false) {
    if (!forceRefresh && this.categoriesCache$.value !== null) {
      return { data: this.categoriesCache$.value, error: null };
    }

    if (this.loadingCategoriesPromise && !forceRefresh) {
      return this.loadingCategoriesPromise;
    }

    this.loadingCategoriesPromise = (async () => {
      const supabase = this.supabaseService.getClient();
      const { data, error } = await supabase
        .from('categories')
        .select('*');

      const list = data || [];
      if (!error) {
        this.categoriesCache$.next(list);
      }
      this.loadingCategoriesPromise = null;
      return { data: list, error };
    })();

    return this.loadingCategoriesPromise;
  }

  async getProductById(id: number) {
    const cached = this.productsCache$.value;
    if (cached) {
      const found = cached.find((p: any) => Number(p.id) === Number(id));
      if (found) {
        return { data: found, error: null };
      }
    }

    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('id', id)
      .single();

    return { data: data || null, error };
  }

  // ========== BANNERS ==========
  async getBanners() {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('banners')
      .select('*')
      .eq('is_active', true)
      .order('display_order');

    return { data: data || [], error };
  }

  // ========== EVENTOS ==========
  async getEvents() {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('is_active', true)
      .order('event_date');

    return { data: data || [], error };
  }

  // ========== VIDEOS ==========
  async getVideos() {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .eq('is_active', true);

    return { data: data || [], error };
  }
}