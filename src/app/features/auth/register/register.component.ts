import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="logo">
          <div class="logo-icon">8</div>
          <div class="logo-text">
            <span class="logo-black">BLACK</span>
            <span class="logo-blue">POOL</span>
          </div>
        </div>
        <h2>Crear Cuenta</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Nombre completo</label>
            <input type="text" [(ngModel)]="fullName" name="fullName" required>
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" required>
          </div>
          <div class="form-group">
            <label>Contraseña</label>
            <input type="password" [(ngModel)]="password" name="password" required>
          </div>
          <div *ngIf="error" class="error-message">{{ error }}</div>
          <div *ngIf="success" class="success-message">{{ success }}</div>
          <button type="submit" class="btn-submit">Registrarse</button>
        </form>
        <p class="auth-link">
          ¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0a0a0a, #1a1a2e);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .auth-card {
      background: #1a1a1a;
      border: 1px solid #2a2a2a;
      border-radius: 16px;
      padding: 40px;
      width: 100%;
      max-width: 450px;
    }
    .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-bottom: 30px;
    }
    .logo-icon {
      width: 50px;
      height: 50px;
      background: radial-gradient(circle at 30% 30%, #333, #000);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      font-weight: bold;
      color: white;
      border: 2px solid #3b82f6;
    }
    .logo-text {
      display: flex;
      flex-direction: column;
      line-height: 1;
    }
    .logo-black { color: white; font-size: 24px; font-weight: 900; letter-spacing: 2px; }
    .logo-blue { color: #3b82f6; font-size: 24px; font-weight: 900; letter-spacing: 2px; }
    h2 { color: white; text-align: center; margin-bottom: 30px; }
    .form-group { margin-bottom: 20px; }
    .form-group label { display: block; color: #999; margin-bottom: 8px; font-size: 14px; }
    .form-group input {
      width: 100%;
      background: #0a0a0a;
      border: 1px solid #2a2a2a;
      color: white;
      padding: 12px;
      border-radius: 8px;
      font-size: 15px;
      box-sizing: border-box;
    }
    .form-group input:focus { outline: none; border-color: #3b82f6; }
    .error-message {
      background: #ef4444;
      color: white;
      padding: 10px;
      border-radius: 8px;
      margin-bottom: 20px;
      font-size: 14px;
    }
    .success-message {
      background: #10b981;
      color: white;
      padding: 10px;
      border-radius: 8px;
      margin-bottom: 20px;
      font-size: 14px;
    }
    .btn-submit {
      width: 100%;
      background: #3b82f6;
      color: white;
      border: none;
      padding: 14px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      transition: background 0.3s;
    }
    .btn-submit:hover { background: #2563eb; }
    .auth-link {
      text-align: center;
      color: #999;
      margin-top: 20px;
      font-size: 14px;
    }
    .auth-link a { color: #3b82f6; text-decoration: none; }
  `]
})
export class RegisterComponent {
  email = '';
  password = '';
  fullName = '';
  error = '';
  success = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async onSubmit() {
    this.error = '';
    this.success = '';

    if (!this.fullName || !this.email || !this.password) {
      this.error = 'Por favor completa todos los campos';
      return;
    }

    try {
      const result = await this.authService.signUp(this.email, this.password, this.fullName);
      if (result.error) {
       this.error = result.error?.message || 'Error al registrarse';
      } else {
        this.success = '¡Cuenta creada exitosamente!';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      }
    } catch (err: any) {
      this.error = err?.message || 'Error al registrarse';
    }
  }
}