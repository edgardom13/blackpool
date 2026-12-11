import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-energy-glow"></div>
      <div class="footer-ball-8">8</div>

      <div class="container footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="logo">
              <div class="logo-icon">8</div>
              <div class="logo-text">
                <span class="logo-black">BLACK</span>
                <span class="logo-blue">POOL</span>
              </div>
            </div>
            <p>Más que un juego, es un estilo de vida.</p>
          </div>

          <div class="footer-links">
            <h4>Enlaces rápidos</h4>
            <ul>
              <li><a routerLink="/">Inicio</a></li>
              <li><a routerLink="/events">Torneos</a></li>
              <li><a routerLink="/categories">Categorías</a></li>
              <li><a routerLink="/shop">Tienda</a></li>
              <li><a routerLink="/contact">Contacto</a></li>
            </ul>
          </div>

          <div class="footer-links">
            <h4>Categorías</h4>
            <ul>
              <li><a routerLink="/shop" [queryParams]="{category: 'tacos'}">Tacos</a></li>
              <li><a routerLink="/shop" [queryParams]="{category: 'bolas'}">Bolas</a></li>
              <li><a routerLink="/shop" [queryParams]="{category: 'triangulos'}">Triángulos</a></li>
              <li><a routerLink="/shop" [queryParams]="{category: 'tiza'}">Tiza</a></li>
              <li><a routerLink="/shop" [queryParams]="{category: 'accesorios'}">Accesorios</a></li>
            </ul>
          </div>

          <div class="footer-contact">
            <h4>Contáctanos</h4>
            <p>📞 +57 301 268 06 59</p>
            <p>📍 Valledupar - Cesar, Colombia</p>
            <div class="social-links">
              <a href="#" aria-label="Instagram" title="Instagram">
                <svg viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm8.93 1.35a1.12 1.12 0 1 1 0 2.25 1.12 1.12 0 0 1 0-2.25ZM12 6.85A5.15 5.15 0 1 1 6.85 12 5.15 5.15 0 0 1 12 6.85Zm0 1.8A3.35 3.35 0 1 0 15.35 12 3.35 3.35 0 0 0 12 8.65Z"/></svg>
              </a>
              <a href="#" aria-label="TikTok" title="TikTok">
                <svg viewBox="0 0 24 24"><path d="M16.6 5.82A4.34 4.34 0 0 1 13.7 2h-3.1v13.92a2.52 2.52 0 1 1-1.75-2.4v-3.18a5.62 5.62 0 1 0 4.85 5.58V9.27a7.4 7.4 0 0 0 4.35 1.4V7.6a4.32 4.32 0 0 1-1.45-1.78Z"/></svg>
              </a>
              <a href="#" aria-label="YouTube" title="YouTube">
                <svg viewBox="0 0 24 24"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15.02V8.98L15.2 12 10 15.02Z"/></svg>
              </a>
              <a href="#" aria-label="Facebook" title="Facebook">
                <svg viewBox="0 0 24 24"><path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14A22.7 22.7 0 0 0 14.3 4c-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.77V22h3.33Z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 Black Pool. Todos los derechos reservados.</span>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      position: relative;
      overflow: hidden;
      background: linear-gradient(180deg, #040711 0%, #070d20 100%);
      color: #ffffff;
      padding: 60px 0 26px;
      border-top: 1px solid rgba(56, 189, 248, 0.25);
    }
    .footer-energy-glow {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(ellipse at 20% 90%, rgba(0, 149, 255, 0.28), transparent 55%),
        radial-gradient(ellipse at 85% 85%, rgba(139, 92, 246, 0.3), transparent 55%);
      pointer-events: none;
    }
    .footer-ball-8 {
      position: absolute;
      right: 28px;
      bottom: 24px;
      width: 92px;
      height: 92px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 25%, #64748b 0%, #0f172a 48%, #020408 100%);
      border: 2px solid rgba(56, 189, 248, 0.5);
      box-shadow: 0 0 36px rgba(0, 149, 255, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 36px;
      font-weight: 900;
      color: #ffffff;
      opacity: 0.9;
      pointer-events: none;
    }
    .footer-inner {
      position: relative;
      z-index: 2;
    }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 1.3fr 1fr 1fr 1.2fr;
      gap: 36px;
      margin-bottom: 36px;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 11px;
      margin-bottom: 14px;
    }
    .logo-icon {
      width: 46px;
      height: 46px;
      background: radial-gradient(circle at 32% 28%, #64748b 0%, #0f172a 45%, #020408 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: 900;
      color: #ffffff;
      border: 2px solid #38bdf8;
      box-shadow: 0 0 18px rgba(0, 149, 255, 0.55);
    }
    .logo-text { display: flex; flex-direction: column; line-height: 0.95; }
    .logo-black { color: #ffffff; font-size: 20px; font-weight: 900; font-style: italic; letter-spacing: 1.5px; }
    .logo-blue { color: #0095ff; font-size: 20px; font-weight: 900; font-style: italic; letter-spacing: 1.5px; }
    .footer-brand p { color: #94a3b8; font-size: 14px; margin: 0; }
    .footer-links h4, .footer-contact h4 {
      color: #ffffff;
      margin: 0 0 16px 0;
      font-size: 15px;
      font-weight: 800;
    }
    .footer-links ul { list-style: none; padding: 0; margin: 0; }
    .footer-links li { margin-bottom: 9px; }
    .footer-links a {
      color: #94a3b8;
      text-decoration: none;
      font-size: 14px;
      transition: color 0.25s ease;
    }
    .footer-links a:hover { color: #38bdf8; }
    .footer-contact p { color: #94a3b8; font-size: 14px; margin: 0 0 8px 0; }
    .social-links { display: flex; gap: 10px; margin-top: 14px; }
    .social-links a {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: rgba(16, 23, 42, 0.85);
      border: 1px solid rgba(56, 189, 248, 0.3);
      color: #e2e8f0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.25s ease;
    }
    .social-links a svg { width: 17px; height: 17px; fill: currentColor; }
    .social-links a:hover {
      background: #0095ff;
      color: #ffffff;
      transform: translateY(-3px);
      box-shadow: 0 0 18px rgba(0, 149, 255, 0.6);
    }
    .footer-bottom {
      border-top: 1px solid rgba(56, 189, 248, 0.16);
      padding-top: 20px;
      text-align: center;
      color: #94a3b8;
      font-size: 13px;
    }

    @media (max-width: 900px) {
      .footer-grid { grid-template-columns: repeat(2, 1fr); }
      .footer-ball-8 { width: 68px; height: 68px; font-size: 26px; opacity: 0.5; }
    }
    @media (max-width: 560px) {
      .footer-grid { grid-template-columns: 1fr; gap: 24px; }
      .footer-ball-8 { display: none; }
    }
  `]
})
export class FooterComponent {}