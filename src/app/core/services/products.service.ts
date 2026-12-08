import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private supabaseService: SupabaseService) {}

  async getFeaturedProducts() {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('is_featured', true)
      .limit(6);
    
    console.log('📡 getFeaturedProducts - data:', data, 'error:', error);
    return { data: data || [], error };
  }

  async getAllProducts() {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(name, slug)');
    
    console.log('📡 getAllProducts - data:', data, 'error:', error);
    return { data: data || [], error };
  }

  async getCategories() {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('categories')
      .select('*');
    
    console.log('📡 getCategories - data:', data, 'error:', error);
    return { data: data || [], error };
  }

  async getProductById(id: number) {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('id', id)
      .single();
    
    return { data: data || null, error };
  }
}