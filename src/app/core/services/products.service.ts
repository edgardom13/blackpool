import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private supabaseService: SupabaseService) {}

  // ========== PRODUCTOS ==========
  async getFeaturedProducts() {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('is_featured', true)
      .eq('visible', true)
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