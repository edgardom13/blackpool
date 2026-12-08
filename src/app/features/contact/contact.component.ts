import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="contact-hero">
      <div class="container">
        <h1>Contáctanos</h1>
        <p>Estamos aquí para ayudarte</p>
      </div>
    </section>

    <section class="contact-content">
      <div class="container">
        <div class="contact-grid">
          <!-- Información de contacto -->
          <div class="contact-info">
            <h2>Información de Contacto</h2>
            
            <div class="contact-item">
              <div class="contact-icon">📞</div>
              <div class="contact-details">
                <h3>Teléfono / WhatsApp</h3>
                <a href="https://wa.me/573012680659" target="_blank" class="contact-link">
                  301 268 06 59
                </a>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">📧</div>
              <div class="contact-details">
                <h3>Email</h3>
                <a href="mailto:info@blackpool.cl" class="contact-link">
                  info@blackpool.cl
                </a>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">📍</div>
              <div class="contact-details">
                <h3>Ubicación</h3>
                <p class="contact-link">Valledupar - Cesar, Colombia</p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">🕐</div>
              <div class="contact-details">
                <h3>Horario de Atención</h3>
                <p class="contact-link">Lunes a Sábado: 9:00 AM - 7:00 PM</p>
              </div>
            </div>

            <div class="social-links">
              <h3>Síguenos</h3>
              <div class="social-icons">
                <a href="#" class="social-icon">📷</a>
                <a href="#" class="social-icon">🎵</a>
                <a href="#" class="social-icon">▶️</a>
                <a href="#" class="social-icon">📘</a>
              </div>
            </div>
          </div>

          <!-- Formulario de contacto -->
          <div class="contact-form-wrapper">
            <h2>Envíanos un mensaje</h2>
            <form (ngSubmit)="sendMessage()" class="contact-form">
              <div class="form-group">
                <label for="name">Nombre completo</label>
                <input type="text" id="name" [(ngModel)]="formData.name" name="name" required>
              </div>

              <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" [(ngModel)]="formData.email" name="email" required>
              </div>

              <div class="form-group">
                <label for="phone">Teléfono (opcional)</label>
                <input type="tel" id="phone" [(ngModel)]="formData.phone" name="phone">
              </div>

              <div class="form-group">
                <label for="subject">Asunto</label>
                <select id="subject" [(ngModel)]="formData.subject" name="subject" required>
                  <option value="">Selecciona un asunto</option>
                  <option value="consulta">Consulta general</option>
                  <option value="producto">Información de producto</option>
                  <option value="pedido">Estado de pedido</option>
                  <option value="soporte">Soporte técnico</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div class="form-group">
                <label for="message">Mensaje</label>
                <textarea id="message" [(ngModel)]="formData.message" name="message" rows="5" required></textarea>
              </div>

              <button type="submit" class="btn-submit">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-hero {
      background: radial-gradient(circle at 70% 40%, rgba(0, 149, 255, 0.22), transparent 60%), linear-gradient(135deg, #05070b, #0c1829);
      padding: 56px 0;
      text-align: center;
      border-bottom: 1px solid rgba(56, 189, 248, 0.14);
    }
    .contact-hero h1 {
      color: #ffffff;
      font-size: clamp(32px, 4.5vw, 48px);
      font-weight: 900;
      font-style: italic;
      margin: 0 0 10px 0;
    }
    .contact-hero p { color: #94a3b8; font-size: 16px; margin: 0; }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .contact-content {
      padding: 60px 0 80px;
      background: #06090e;
      min-height: 60vh;
    }
    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
    }
    .contact-info h2, .contact-form-wrapper h2 {
      color: #ffffff;
      font-size: 28px;
      font-weight: 800;
      margin: 0 0 30px 0;
    }
    .contact-item {
      display: flex;
      gap: 20px;
      margin-bottom: 30px;
      padding: 20px;
      background: #101722;
      border-radius: 12px;
      border: 1px solid rgba(148, 163, 184, 0.15);
      transition: all 0.25s ease;
    }
    .contact-item:hover {
      border-color: #0095ff;
      transform: translateX(4px);
    }
    .contact-icon {
      font-size: 32px;
      flex-shrink: 0;
    }
    .contact-details h3 {
      color: #e2e8f0;
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 8px 0;
    }
    .contact-link {
      color: #0095ff;
      text-decoration: none;
      font-size: 15px;
      transition: color 0.25s ease;
    }
    .contact-link:hover {
      color: #38bdf8;
    }
    .social-links {
      margin-top: 40px;
    }
    .social-links h3 {
      color: #e2e8f0;
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 16px 0;
    }
    .social-icons {
      display: flex;
      gap: 12px;
    }
    .social-icon {
      width: 44px;
      height: 44px;
      background: #101722;
      border: 1px solid rgba(148, 163, 184, 0.15);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      text-decoration: none;
      transition: all 0.25s ease;
    }
    .social-icon:hover {
      background: #0095ff;
      border-color: #0095ff;
      transform: translateY(-4px);
    }
    .contact-form-wrapper {
      background: #101722;
      border: 1px solid rgba(148, 163, 184, 0.15);
      border-radius: 16px;
      padding: 40px;
    }
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .form-group {
      display: flex;
      flex-direction: column;
    }
    .form-group label {
      color: #94a3b8;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 8px;
    }
    .form-group input,
    .form-group select,
    .form-group textarea {
      background: #06090e;
      border: 1px solid rgba(148, 163, 184, 0.2);
      color: #ffffff;
      padding: 12px;
      border-radius: 8px;
      font-size: 15px;
      font-family: inherit;
      transition: border-color 0.25s ease;
    }
    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: #0095ff;
    }
    .form-group textarea {
      resize: vertical;
      min-height: 120px;
    }
    .btn-submit {
      background: #0095ff;
      color: #ffffff;
      border: none;
      padding: 14px 32px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.25s ease;
      margin-top: 10px;
    }
    .btn-submit:hover {
      background: #0077cc;
      transform: translateY(-2px);
    }

    @media (max-width: 960px) {
      .contact-grid {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }
    @media (max-width: 640px) {
      .contact-form-wrapper {
        padding: 24px;
      }
    }
  `]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  sendMessage() {
    if (!this.formData.name || !this.formData.email || !this.formData.subject || !this.formData.message) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    // Construir mensaje para WhatsApp
    const message = `¡Hola! Soy *${this.formData.name}*.\n\n` +
      `📧 Email: ${this.formData.email}\n` +
      (this.formData.phone ? `📞 Teléfono: ${this.formData.phone}\n` : '') +
      `📋 Asunto: ${this.formData.subject}\n\n` +
      `💬 Mensaje:\n${this.formData.message}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/573012680659?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Limpiar formulario
    this.formData = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
    
    alert('✅ ¡Mensaje enviado! Te contactaremos pronto.');
  }
}