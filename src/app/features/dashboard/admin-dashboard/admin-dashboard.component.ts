import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ProductsService } from '../../../core/services/products.service';
import { SupabaseService } from '../../../core/services/supabase.service';
import { ImageUploadComponent } from '../../../shared/components/image-upload/image-upload.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ImageUploadComponent],
  template: `
    <div class="dashboard">
      <aside class="sidebar">
        <div class="sidebar-header">
          <div class="logo-icon">8</div>
          <span>Admin Panel</span>
        </div>
        <nav class="sidebar-nav">
          <a (click)="activeTab = 'overview'" [class.active]="activeTab === 'overview'">📊 Resumen</a>
          <a (click)="activeTab = 'products'" [class.active]="activeTab === 'products'">🎱 Productos</a>
          <a (click)="activeTab = 'banners'" [class.active]="activeTab === 'banners'">🖼️ Banners</a>
          <a (click)="activeTab = 'events'" [class.active]="activeTab === 'events'">📅 Eventos</a>
          <a (click)="activeTab = 'videos'" [class.active]="activeTab === 'videos'">🎥 Videos</a>
          <a routerLink="/" class="back-link">🏠 Volver a la tienda</a>
          <button type="button" class="btn-logout-sidebar" (click)="logout()">🚪 Salir</button>
        </nav>
      </aside>
      <main class="main-content">
        <header class="dashboard-header">
          <h1>{{ getTabTitle() }}</h1>
          <div class="user-info">
            <span>{{ userEmail }}</span>
            <button type="button" class="btn-logout" (click)="logout()">🚪 Salir</button>
          </div>
        </header>

        <!-- RESUMEN -->
        <div *ngIf="activeTab === 'overview'" class="tab-content">
          <div class="stats-grid">
            <div class="stat-card"><h3>Productos</h3><p class="stat-number">{{ products.length }}</p></div>
            <div class="stat-card"><h3>Banners Activos</h3><p class="stat-number">{{ banners.length }}</p></div>
            <div class="stat-card"><h3>Eventos</h3><p class="stat-number">{{ events.length }}</p></div>
            <div class="stat-card"><h3>Videos</h3><p class="stat-number">{{ videos.length }}</p></div>
          </div>
        </div>

        <!-- PRODUCTOS -->
        <div *ngIf="activeTab === 'products'" class="tab-content">
          <button type="button" class="btn-primary" (click)="showAddProduct = true">+ Nuevo Producto</button>
          <div class="products-table">
            <table>
              <thead>
                <tr>
                  <th>Img</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Categoría</th>
                  <th>Visible</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let product of products">
                  <td>
                    <div class="table-thumb">
                      <img *ngIf="product.image_url" [src]="product.image_url" [alt]="product.name">
                      <span *ngIf="!product.image_url" class="thumb-placeholder">🎱</span>
                    </div>
                  </td>
                  <td>{{ product.name }}</td>
                  <td>\${{ product.price }}</td>
                  <td>{{ product.stock }}</td>
                  <td>{{ product.categories?.name }}</td>
                  <td>
                    <button type="button" class="btn-eye" (click)="toggleProductVisibility(product)">
                      {{ product.visible ? '👁️' : '🙈' }}
                    </button>
                  </td>
                  <td>
                    <button type="button" class="btn-edit" (click)="editProduct(product)">Editar</button>
                    <button type="button" class="btn-delete" (click)="deleteProduct(product.id)">Eliminar</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- BANNERS -->
        <div *ngIf="activeTab === 'banners'" class="tab-content">
          <button type="button" class="btn-primary" (click)="showAddBanner = true">+ Nuevo Banner</button>
          <div class="items-grid">
            <div class="item-card banner-card" *ngFor="let banner of banners">
              <div class="banner-preview">
                <img *ngIf="banner.image_url" [src]="banner.image_url" [alt]="banner.title">
                <div *ngIf="!banner.image_url" class="banner-placeholder">Sin imagen</div>
                <div class="banner-overlay">
                  <h3>{{ banner.title }}</h3>
                  <p>{{ banner.subtitle }}</p>
                </div>
              </div>
              <div class="item-actions">
                <button type="button" class="btn-toggle" (click)="toggleBanner(banner)">
                  {{ banner.is_active ? '✅ Activo' : '❌ Inactivo' }}
                </button>
                <button type="button" class="btn-edit" (click)="editBanner(banner)">Editar</button>
                <button type="button" class="btn-delete" (click)="deleteBanner(banner.id)">Eliminar</button>
              </div>
            </div>
          </div>
        </div>

        <!-- EVENTOS -->
        <div *ngIf="activeTab === 'events'" class="tab-content">
          <button type="button" class="btn-primary" (click)="showAddEvent = true">+ Nuevo Evento</button>
          <div class="items-grid">
            <div class="item-card event-card" *ngFor="let event of events">
              <div class="event-preview">
                <img *ngIf="event.image_url" [src]="event.image_url" [alt]="event.title">
                <div *ngIf="!event.image_url" class="event-placeholder">📅</div>
              </div>
              <div class="event-info">
                <h3>{{ event.title }}</h3>
                <p>📍 {{ event.location }}</p>
                <p>📅 {{ event.event_date }} | 🕐 {{ event.event_time }}</p>
              </div>
              <div class="item-actions">
                <button type="button" class="btn-toggle" (click)="toggleEvent(event)">
                  {{ event.is_active ? '✅ Activo' : '❌ Inactivo' }}
                </button>
                <button type="button" class="btn-edit" (click)="editEvent(event)">Editar</button>
                <button type="button" class="btn-delete" (click)="deleteEvent(event.id)">Eliminar</button>
              </div>
            </div>
          </div>
        </div>

        <!-- VIDEOS -->
        <div *ngIf="activeTab === 'videos'" class="tab-content">
          <button type="button" class="btn-primary" (click)="showAddVideo = true">+ Nuevo Video</button>
          <div class="items-grid">
            <div class="item-card" *ngFor="let video of videos">
              <h3>{{ video.title }}</h3>
              <p>{{ video.description }}</p>
              <div class="item-actions">
                <button type="button" class="btn-toggle" (click)="toggleVideo(video)">
                  {{ video.is_active ? '✅ Activo' : '❌ Inactivo' }}
                </button>
                <button type="button" class="btn-delete" (click)="deleteVideo(video.id)">Eliminar</button>
              </div>
            </div>
          </div>
        </div>

        <!-- MODAL PRODUCTO -->
        <div *ngIf="showAddProduct" class="modal-overlay" (click)="closeProductModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <h2>{{ editingProduct ? 'Editar Producto' : 'Nuevo Producto' }}</h2>
            <form (ngSubmit)="saveProduct()">
              <div class="form-group">
                <label>Imagen del producto</label>
                <app-image-upload 
                  [currentUrl]="newProduct.image_url"
                  (urlChange)="onProductImageChange($event)">
                </app-image-upload>
              </div>
              <div class="form-group">
                <label>Nombre</label>
                <input [(ngModel)]="newProduct.name" name="name" required>
              </div>
              <div class="form-group">
                <label>Descripción</label>
                <textarea [(ngModel)]="newProduct.description" name="description"></textarea>
              </div>
              <div class="form-group">
                <label>Precio</label>
                <input type="number" [(ngModel)]="newProduct.price" name="price" required>
              </div>
              <div class="form-group">
                <label>Stock</label>
                <input type="number" [(ngModel)]="newProduct.stock" name="stock" required>
              </div>
              <div class="form-group">
                <label>Categoría ID</label>
                <input type="number" [(ngModel)]="newProduct.category_id" name="category_id" required>
              </div>
              <div class="form-group">
                <label>
                  <input type="checkbox" [(ngModel)]="newProduct.is_featured" name="is_featured">
                  Producto destacado
                </label>
              </div>
              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="closeProductModal()">Cancelar</button>
                <button type="submit" class="btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>

        <!-- MODAL BANNER -->
        <div *ngIf="showAddBanner" class="modal-overlay" (click)="closeBannerModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <h2>{{ editingBanner ? 'Editar Banner' : 'Nuevo Banner' }}</h2>
            <form (ngSubmit)="saveBanner()">
              <div class="form-group">
                <label>Imagen de fondo</label>
                <app-image-upload 
                  [currentUrl]="newBanner.image_url"
                  (urlChange)="onBannerImageChange($event)">
                </app-image-upload>
              </div>
              <div class="form-group">
                <label>Título</label>
                <input [(ngModel)]="newBanner.title" name="title" required>
              </div>
              <div class="form-group">
                <label>Subtítulo</label>
                <input [(ngModel)]="newBanner.subtitle" name="subtitle">
              </div>
              <div class="form-group">
                <label>Texto del botón</label>
                <input [(ngModel)]="newBanner.button_text" name="button_text">
              </div>
              <div class="form-group">
                <label>Link del botón</label>
                <input [(ngModel)]="newBanner.button_link" name="button_link">
              </div>
              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="closeBannerModal()">Cancelar</button>
                <button type="submit" class="btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>

        <!-- MODAL EVENTO -->
        <div *ngIf="showAddEvent" class="modal-overlay" (click)="closeEventModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <h2>{{ editingEvent ? 'Editar Evento' : 'Nuevo Evento' }}</h2>
            <form (ngSubmit)="saveEvent()">
              <div class="form-group">
                <label>Imagen del evento</label>
                <app-image-upload 
                  [currentUrl]="newEvent.image_url"
                  (urlChange)="onEventImageChange($event)">
                </app-image-upload>
              </div>
              <div class="form-group">
                <label>Título</label>
                <input [(ngModel)]="newEvent.title" name="title" required>
              </div>
              <div class="form-group">
                <label>Descripción</label>
                <textarea [(ngModel)]="newEvent.description" name="description"></textarea>
              </div>
              <div class="form-group">
                <label>Ubicación</label>
                <input [(ngModel)]="newEvent.location" name="location">
              </div>
              <div class="form-group">
                <label>Fecha</label>
                <input type="date" [(ngModel)]="newEvent.event_date" name="event_date">
              </div>
              <div class="form-group">
                <label>Hora</label>
                <input [(ngModel)]="newEvent.event_time" name="event_time">
              </div>
              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="closeEventModal()">Cancelar</button>
                <button type="submit" class="btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>

        <!-- MODAL VIDEO -->
        <div *ngIf="showAddVideo" class="modal-overlay" (click)="showAddVideo = false">
          <div class="modal" (click)="$event.stopPropagation()">
            <h2>Nuevo Video</h2>
            <form (ngSubmit)="addVideo()">
              <div class="form-group">
                <label>Título</label>
                <input [(ngModel)]="newVideo.title" name="title" required>
              </div>
              <div class="form-group">
                <label>Descripción</label>
                <textarea [(ngModel)]="newVideo.description" name="description"></textarea>
              </div>
              <div class="form-group">
                <label>URL de YouTube (embed)</label>
                <input [(ngModel)]="newVideo.youtube_url" name="youtube_url" required>
              </div>
              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="showAddVideo = false">Cancelar</button>
                <button type="submit" class="btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .dashboard { display: flex; min-height: 100vh; background: #06090e; width: 100%; }
    .sidebar { width: 250px; background: #0b1018; border-right: 1px solid rgba(255,255,255,0.08); padding: 20px; flex-shrink: 0; }
    .sidebar-header { display: flex; align-items: center; gap: 10px; padding-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 20px; color: #fff; font-weight: 800; }
    .logo-icon { width: 38px; height: 38px; background: radial-gradient(circle at 30% 30%, #475569, #05070b); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 900; color: #fff; border: 2px solid #0095ff; }
    .sidebar-nav a { display: block; color: #94a3b8; padding: 12px; margin-bottom: 6px; border-radius: 8px; cursor: pointer; transition: all 0.2s; text-decoration: none; }
    .sidebar-nav a:hover, .sidebar-nav a.active { background: #121b29; color: #38bdf8; }
    .back-link { margin-top: 20px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 16px; color: #38bdf8; }
    .btn-logout-sidebar {
      width: 100%;
      margin-top: 8px;
      background: rgba(239, 68, 68, 0.14);
      color: #fca5a5;
      border: 1px solid rgba(239, 68, 68, 0.35);
      padding: 11px 14px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 700;
      font-size: 14px;
      text-align: left;
      transition: all 0.2s ease;
    }
    .btn-logout-sidebar:hover {
      background: #ef4444;
      color: #ffffff;
      border-color: #ef4444;
    }
    .main-content { flex: 1; padding: 28px; overflow-x: auto; }
    .dashboard-header { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 28px; flex-wrap: wrap; }
    .dashboard-header h1 { color: #fff; margin: 0; }
    .user-info { display: flex; align-items: center; gap: 12px; color: #94a3b8; flex-wrap: wrap; }
    .btn-logout {
      background: rgba(239, 68, 68, 0.16);
      color: #fca5a5;
      border: 1px solid rgba(239, 68, 68, 0.45);
      padding: 8px 16px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 700;
      font-size: 13px;
      transition: all 0.2s ease;
    }
    .btn-logout:hover {
      background: #ef4444;
      color: #ffffff;
      border-color: #ef4444;
    }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
    .stat-card { background: #101722; border: 1px solid rgba(148,163,184,0.15); border-radius: 12px; padding: 22px; }
    .stat-card h3 { color: #94a3b8; margin: 0 0 8px 0; font-size: 13px; }
    .stat-number { color: #fff; font-size: 30px; font-weight: 900; margin: 0; }
    .btn-primary { background: #0095ff; color: #fff; border: none; padding: 11px 22px; border-radius: 8px; cursor: pointer; font-weight: 700; margin-bottom: 18px; }
    .products-table { background: #101722; border-radius: 12px; overflow-x: auto; border: 1px solid rgba(148,163,184,0.15); }
    table { width: 100%; border-collapse: collapse; min-width: 700px; }
    th, td { padding: 14px; text-align: left; color: #fff; border-bottom: 1px solid rgba(255,255,255,0.06); }
    th { background: #0b1018; color: #94a3b8; font-size: 12px; text-transform: uppercase; }
    .table-thumb { width: 60px; height: 60px; border-radius: 8px; overflow: hidden; background: #06090e; display: flex; align-items: center; justify-content: center; }
    .table-thumb img { width: 100%; height: 100%; object-fit: cover; }
    .thumb-placeholder { font-size: 28px; }
    .btn-eye { background: transparent; border: none; font-size: 20px; cursor: pointer; }
    .btn-edit, .btn-delete, .btn-toggle { padding: 6px 12px; border: none; border-radius: 6px; cursor: pointer; margin-right: 6px; font-size: 12px; font-weight: 700; }
    .btn-edit { background: #0095ff; color: #fff; }
    .btn-delete { background: #ef4444; color: #fff; }
    .btn-toggle { background: #10b981; color: #fff; }
    .items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 18px; }
    .item-card { background: #101722; border: 1px solid rgba(148,163,184,0.15); border-radius: 12px; padding: 20px; transition: all 0.25s; }
    .item-card:hover { border-color: #0095ff; transform: translateY(-2px); }
    .item-card h3 { color: #fff; margin: 0 0 10px 0; font-size: 18px; }
    .item-card p { color: #94a3b8; margin: 0 0 8px 0; font-size: 14px; }
    .item-actions { margin-top: 16px; display: flex; gap: 8px; flex-wrap: wrap; }
    .banner-preview { position: relative; height: 160px; border-radius: 8px; overflow: hidden; margin-bottom: 12px; }
    .banner-preview img { width: 100%; height: 100%; object-fit: cover; }
    .banner-placeholder { width: 100%; height: 100%; background: linear-gradient(135deg, #1e293b, #0f172a); display: flex; align-items: center; justify-content: center; color: #64748b; font-size: 14px; }
    .banner-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, transparent, rgba(0,0,0,0.85)); display: flex; flex-direction: column; justify-content: flex-end; padding: 16px; }
    .banner-overlay h3 { color: #fff; margin: 0 0 4px 0; font-size: 16px; }
    .banner-overlay p { color: #cbd5e1; margin: 0; font-size: 13px; }
    .event-preview { height: 140px; border-radius: 8px; overflow: hidden; margin-bottom: 12px; background: #06090e; }
    .event-preview img { width: 100%; height: 100%; object-fit: cover; }
    .event-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 48px; }
    .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 16px; }
    .modal { background: #101722; border: 1px solid rgba(148,163,184,0.2); border-radius: 16px; padding: 28px; width: 100%; max-width: 560px; max-height: 90vh; overflow-y: auto; }
    .modal h2 { color: #fff; margin-top: 0; }
    .form-group { margin-bottom: 14px; }
    .form-group label { display: block; color: #94a3b8; margin-bottom: 6px; font-size: 13px; font-weight: 600; }
    .form-group input, .form-group textarea, .form-group select { width: 100%; background: #06090e; border: 1px solid rgba(148,163,184,0.2); color: #fff; padding: 10px; border-radius: 8px; box-sizing: border-box; }
    .form-group textarea { min-height: 80px; resize: vertical; }
    .form-group input[type="checkbox"] { width: auto; margin-right: 8px; }
    .modal-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 18px; }
    .btn-cancel { background: #1e293b; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; }
    @media (max-width: 960px) {
      .dashboard { flex-direction: column; }
      .sidebar { width: 100%; border-right: none; border-bottom: 1px solid rgba(255,255,255,0.08); }
      .sidebar-nav { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .sidebar-nav a { margin-bottom: 0; }
      .btn-logout-sidebar { width: auto; margin-top: 0; }
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 560px) { .stats-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminDashboardComponent implements OnInit {
  activeTab = 'overview';
  products: any[] = [];
  banners: any[] = [];
  events: any[] = [];
  videos: any[] = [];
  userEmail = '';

  showAddProduct = false;
  showAddBanner = false;
  showAddEvent = false;
  showAddVideo = false;

  editingProduct: any = null;
  editingBanner: any = null;
  editingEvent: any = null;

  newProduct: any = { name: '', description: '', price: 0, stock: 0, category_id: 1, is_featured: false, image_url: '' };
  newBanner: any = { title: '', subtitle: '', button_text: '', button_link: '', image_url: '' };
  newEvent: any = { title: '', description: '', location: '', event_date: '', event_time: '', image_url: '' };
  newVideo: any = { title: '', description: '', youtube_url: '' };

  constructor(
    private authService: AuthService,
    private productsService: ProductsService,
    private supabaseService: SupabaseService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.userEmail = user?.email || '';
    });
    this.loadAll();
  }

  async logout() {
    try {
      await this.authService.signOut();
    } catch (err) {
      console.error('❌ Error al cerrar sesión:', err);
    } finally {
      this.router.navigate(['/auth/login']);
    }
  }

  async loadAll() {
    await Promise.all([
      this.loadProducts(),
      this.loadBanners(),
      this.loadEvents(),
      this.loadVideos()
    ]);
    this.cdr.detectChanges();
  }

  async loadProducts() { const { data } = await this.productsService.getAllProducts(); this.products = data || []; }
  async loadBanners() { const { data } = await this.productsService.getBanners(); this.banners = data || []; }
  async loadEvents() { const { data } = await this.productsService.getEvents(); this.events = data || []; }
  async loadVideos() { const { data } = await this.productsService.getVideos(); this.videos = data || []; }

  getTabTitle() {
    const titles: any = {
      overview: 'Resumen General',
      products: 'Gestión de Productos',
      banners: 'Gestión de Banners',
      events: 'Gestión de Eventos',
      videos: 'Gestión de Videos'
    };
    return titles[this.activeTab];
  }

  // ========== PRODUCTOS ==========
  onProductImageChange(url: string) { this.newProduct.image_url = url; }

  editProduct(product: any) {
    this.editingProduct = product;
    this.newProduct = { ...product };
    this.showAddProduct = true;
  }

  closeProductModal() {
    this.showAddProduct = false;
    this.editingProduct = null;
    this.newProduct = { name: '', description: '', price: 0, stock: 0, category_id: 1, is_featured: false, image_url: '' };
  }

  async saveProduct() {
    const supabase = this.supabaseService.getClient();
    if (this.editingProduct) {
      await supabase.from('products').update(this.newProduct).eq('id', this.editingProduct.id);
    } else {
      await supabase.from('products').insert({ ...this.newProduct, visible: true });
    }
    this.closeProductModal();
    await this.loadProducts();
  }

  async deleteProduct(id: number) {
    if (confirm('¿Eliminar este producto?')) {
      const supabase = this.supabaseService.getClient();
      await supabase.from('products').delete().eq('id', id);
      await this.loadProducts();
    }
  }

  async toggleProductVisibility(product: any) {
    const supabase = this.supabaseService.getClient();
    await supabase.from('products').update({ visible: !product.visible }).eq('id', product.id);
    product.visible = !product.visible;
    this.cdr.detectChanges();
  }

  // ========== BANNERS ==========
  onBannerImageChange(url: string) { this.newBanner.image_url = url; }

  editBanner(banner: any) {
    this.editingBanner = banner;
    this.newBanner = { ...banner };
    this.showAddBanner = true;
  }

  closeBannerModal() {
    this.showAddBanner = false;
    this.editingBanner = null;
    this.newBanner = { title: '', subtitle: '', button_text: '', button_link: '', image_url: '' };
  }

  async saveBanner() {
    const supabase = this.supabaseService.getClient();
    if (this.editingBanner) {
      await supabase.from('banners').update(this.newBanner).eq('id', this.editingBanner.id);
    } else {
      await supabase.from('banners').insert({ ...this.newBanner, is_active: true, display_order: this.banners.length + 1 });
    }
    this.closeBannerModal();
    await this.loadBanners();
  }

  async deleteBanner(id: number) {
    if (confirm('¿Eliminar este banner?')) {
      const supabase = this.supabaseService.getClient();
      await supabase.from('banners').delete().eq('id', id);
      await this.loadBanners();
    }
  }

  async toggleBanner(banner: any) {
    const supabase = this.supabaseService.getClient();
    await supabase.from('banners').update({ is_active: !banner.is_active }).eq('id', banner.id);
    banner.is_active = !banner.is_active;
    this.cdr.detectChanges();
  }

  // ========== EVENTOS ==========
  onEventImageChange(url: string) { this.newEvent.image_url = url; }

  editEvent(event: any) {
    this.editingEvent = event;
    this.newEvent = { ...event };
    this.showAddEvent = true;
  }

  closeEventModal() {
    this.showAddEvent = false;
    this.editingEvent = null;
    this.newEvent = { title: '', description: '', location: '', event_date: '', event_time: '', image_url: '' };
  }

  async saveEvent() {
    const supabase = this.supabaseService.getClient();
    if (this.editingEvent) {
      await supabase.from('events').update(this.newEvent).eq('id', this.editingEvent.id);
    } else {
      await supabase.from('events').insert({ ...this.newEvent, is_active: true });
    }
    this.closeEventModal();
    await this.loadEvents();
  }

  async deleteEvent(id: number) {
    if (confirm('¿Eliminar este evento?')) {
      const supabase = this.supabaseService.getClient();
      await supabase.from('events').delete().eq('id', id);
      await this.loadEvents();
    }
  }

  async toggleEvent(event: any) {
    const supabase = this.supabaseService.getClient();
    await supabase.from('events').update({ is_active: !event.is_active }).eq('id', event.id);
    event.is_active = !event.is_active;
    this.cdr.detectChanges();
  }

  // ========== VIDEOS ==========
  async addVideo() {
    const supabase = this.supabaseService.getClient();
    await supabase.from('videos').insert({ ...this.newVideo, is_active: true });
    this.showAddVideo = false;
    this.newVideo = { title: '', description: '', youtube_url: '' };
    await this.loadVideos();
  }

  async deleteVideo(id: number) {
    if (confirm('¿Eliminar este video?')) {
      const supabase = this.supabaseService.getClient();
      await supabase.from('videos').delete().eq('id', id);
      await this.loadVideos();
    }
  }

  async toggleVideo(video: any) {
    const supabase = this.supabaseService.getClient();
    await supabase.from('videos').update({ is_active: !video.is_active }).eq('id', video.id);
    video.is_active = !video.is_active;
    this.cdr.detectChanges();
  }
}