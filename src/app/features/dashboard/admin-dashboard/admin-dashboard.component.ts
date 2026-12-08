import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ProductsService } from '../../../core/services/products.service';
import { SupabaseService } from '../../../core/services/supabase.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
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
          <a (click)="activeTab = 'orders'" [class.active]="activeTab === 'orders'">📦 Órdenes</a>
          <a (click)="activeTab = 'users'" [class.active]="activeTab === 'users'">👥 Usuarios</a>
          <a routerLink="/" class="back-link">🏠 Volver a la tienda</a>
        </nav>
      </aside>
      <main class="main-content">
        <header class="dashboard-header">
          <h1>{{ getTabTitle() }}</h1>
          <div class="user-info">
            <span>{{ userEmail }}</span>
          </div>
        </header>

        <div *ngIf="activeTab === 'overview'" class="tab-content">
          <div class="stats-grid">
            <div class="stat-card">
              <h3>Productos</h3>
              <p class="stat-number">{{ products.length }}</p>
            </div>
            <div class="stat-card">
              <h3>Ventas Hoy</h3>
              <p class="stat-number">\$0</p>
            </div>
            <div class="stat-card">
              <h3>Usuarios</h3>
              <p class="stat-number">0</p>
            </div>
            <div class="stat-card">
              <h3>Órdenes</h3>
              <p class="stat-number">0</p>
            </div>
          </div>
        </div>

        <div *ngIf="activeTab === 'products'" class="tab-content">
          <button type="button" class="btn-primary" (click)="showAddProduct = true">+ Nuevo Producto</button>
          <div class="products-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Categoría</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let product of products">
                  <td>{{ product.id }}</td>
                  <td>{{ product.name }}</td>
                  <td>\${{ product.price }}</td>
                  <td>{{ product.stock }}</td>
                  <td>{{ product.categories?.name }}</td>
                  <td>
                    <button type="button" class="btn-edit">Editar</button>
                    <button type="button" class="btn-delete" (click)="deleteProduct(product.id)">Eliminar</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div *ngIf="showAddProduct" class="modal-overlay" (click)="showAddProduct = false">
          <div class="modal" (click)="$event.stopPropagation()">
            <h2>Nuevo Producto</h2>
            <form (ngSubmit)="addProduct()">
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
              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="showAddProduct = false">Cancelar</button>
                <button type="submit" class="btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .dashboard {
      display: flex;
      min-height: 100vh;
      background: #06090e;
      width: 100%;
    }
    .sidebar {
      width: 250px;
      background: #0b1018;
      border-right: 1px solid rgba(255, 255, 255, 0.08);
      padding: 20px;
      flex-shrink: 0;
    }
    .sidebar-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-bottom: 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      margin-bottom: 20px;
      color: #ffffff;
      font-weight: 800;
    }
    .logo-icon {
      width: 38px;
      height: 38px;
      background: radial-gradient(circle at 30% 30%, #475569, #05070b);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      color: #ffffff;
      border: 2px solid #0095ff;
    }
    .sidebar-nav a {
      display: block;
      color: #94a3b8;
      padding: 12px;
      margin-bottom: 6px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
    }
    .sidebar-nav a:hover,
    .sidebar-nav a.active {
      background: #121b29;
      color: #38bdf8;
    }
    .back-link {
      margin-top: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding-top: 16px;
      color: #38bdf8;
    }
    .back-link:hover {
      background: #121b29;
      color: #38bdf8;
    }
    .main-content {
      flex: 1;
      padding: 28px;
      overflow-x: auto;
    }
    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 28px;
      flex-wrap: wrap;
    }
    .dashboard-header h1 {
      color: #ffffff;
      margin: 0;
    }
    .user-info {
      color: #94a3b8;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
    }
    .stat-card {
      background: #101722;
      border: 1px solid rgba(148, 163, 184, 0.15);
      border-radius: 12px;
      padding: 22px;
    }
    .stat-card h3 {
      color: #94a3b8;
      margin: 0 0 8px 0;
      font-size: 13px;
    }
    .stat-number {
      color: #ffffff;
      font-size: 30px;
      font-weight: 900;
      margin: 0;
    }
    .btn-primary {
      background: #0095ff;
      color: #ffffff;
      border: none;
      padding: 11px 22px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 700;
      margin-bottom: 18px;
    }
    .products-table {
      background: #101722;
      border-radius: 12px;
      overflow-x: auto;
      border: 1px solid rgba(148, 163, 184, 0.15);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 580px;
    }
    th, td {
      padding: 14px;
      text-align: left;
      color: #ffffff;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    th {
      background: #0b1018;
      color: #94a3b8;
      font-size: 12px;
      text-transform: uppercase;
    }
    .btn-edit, .btn-delete {
      padding: 6px 12px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      margin-right: 6px;
      font-size: 12px;
      font-weight: 700;
    }
    .btn-edit {
      background: #0095ff;
      color: #ffffff;
    }
    .btn-delete {
      background: #ef4444;
      color: #ffffff;
    }
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.75);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 16px;
    }
    .modal {
      background: #101722;
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 16px;
      padding: 28px;
      width: 100%;
      max-width: 500px;
    }
    .modal h2 {
      color: #ffffff;
      margin-top: 0;
    }
    .form-group {
      margin-bottom: 14px;
    }
    .form-group label {
      display: block;
      color: #94a3b8;
      margin-bottom: 6px;
      font-size: 13px;
    }
    .form-group input,
    .form-group textarea {
      width: 100%;
      background: #06090e;
      border: 1px solid rgba(148, 163, 184, 0.2);
      color: #ffffff;
      padding: 10px;
      border-radius: 8px;
      box-sizing: border-box;
    }
    .form-group textarea {
      min-height: 80px;
      resize: vertical;
    }
    .modal-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
      margin-top: 18px;
    }
    .btn-cancel {
      background: #1e293b;
      color: #ffffff;
      border: none;
      padding: 10px 18px;
      border-radius: 8px;
      cursor: pointer;
    }

    @media (max-width: 960px) {
      .dashboard {
        flex-direction: column;
      }
      .sidebar {
        width: 100%;
        border-right: none;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .sidebar-nav {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .sidebar-nav a {
        margin-bottom: 0;
      }
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 560px) {
      .stats-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  activeTab = 'overview';
  products: any[] = [];
  userEmail = '';
  showAddProduct = false;
  newProduct = {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category_id: 1
  };

  constructor(
    private authService: AuthService,
    private productsService: ProductsService,
    private supabaseService: SupabaseService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.userEmail = user?.email || '';
    });
    this.loadProducts();
  }

  async loadProducts() {
    const { data } = await this.productsService.getAllProducts();
    this.products = data || [];
  }

  getTabTitle() {
    const titles: any = {
      overview: 'Resumen General',
      products: 'Gestión de Productos',
      orders: 'Órdenes',
      users: 'Usuarios'
    };
    return titles[this.activeTab];
  }

  async addProduct() {
    const supabase = this.supabaseService.getClient();
    await supabase.from('products').insert(this.newProduct);
    this.showAddProduct = false;
    this.loadProducts();
  }

  async deleteProduct(id: number) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      const supabase = this.supabaseService.getClient();
      await supabase.from('products').delete().eq('id', id);
      this.loadProducts();
    }
  }
}