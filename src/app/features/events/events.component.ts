import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../core/services/products.service';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="events-hero">
      <div class="container">
        <h1>Eventos <span>Black Pool</span></h1>
        <p>Torneos, competencias y encuentros de billar</p>
      </div>
    </section>

    <section class="events-content">
      <div class="container">
        <div *ngIf="loading" class="state-message">
          <div class="spinner"></div>
          <p>Cargando eventos...</p>
        </div>

        <div *ngIf="!loading" class="events-grid">
          <div class="event-card" *ngFor="let event of events">
            <div class="event-image">
              <img 
                *ngIf="event.image_url && !event._imageError" 
                [src]="event.image_url" 
                [alt]="event.title"
                (error)="event._imageError = true">
              <div *ngIf="!event.image_url || event._imageError" class="image-fallback">📅</div>
              <div class="event-date-badge">
                <span class="day">{{ getDay(event.event_date) }}</span>
                <span class="month">{{ getMonth(event.event_date) }}</span>
              </div>
            </div>
            <div class="event-info">
              <h3>{{ event.title }}</h3>
              <p class="event-location">📍 {{ event.location }}</p>
              <p class="event-time">🕐 {{ event.event_time }}</p>
              <p class="event-description">{{ event.description }}</p>
              <button type="button" class="btn-register" (click)="registerEvent(event)">
                📞 Inscribirme
              </button>
            </div>
          </div>
        </div>

        <div *ngIf="!loading && events.length === 0" class="no-events">
          <p>No hay eventos programados próximamente.</p>
          <p class="subtitle">¡Síguenos en redes sociales para estar al tanto!</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .events-hero {
      background: radial-gradient(circle at 70% 40%, rgba(0, 149, 255, 0.22), transparent 60%), linear-gradient(135deg, #05070b, #0c1829);
      padding: 56px 0;
      text-align: center;
      border-bottom: 1px solid rgba(56, 189, 248, 0.14);
    }
    .events-hero h1 { color: #ffffff; font-size: clamp(32px, 4.5vw, 48px); font-weight: 900; font-style: italic; margin: 0 0 10px 0; }
    .events-hero h1 span { color: #0095ff; }
    .events-hero p { color: #94a3b8; font-size: 16px; margin: 0; }
    .container { max-width: 1400px; margin: 0 auto; padding: 0 20px; }
    .events-content { padding: 60px 0 80px; background: #06090e; min-height: 60vh; }
    .events-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 24px; }
    .event-card {
      background: #101722;
      border: 1px solid rgba(148, 163, 184, 0.15);
      border-radius: 16px;
      overflow: hidden;
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
    }
    .event-card:hover {
      border-color: #0095ff;
      box-shadow: 0 20px 40px rgba(0, 149, 255, 0.2);
      transform: translateY(-6px);
    }
    .event-image {
      position: relative;
      height: 220px;
      background: linear-gradient(135deg, #0a0a0a, #1a1a2e);
      overflow: hidden;
    }
    .event-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s;
    }
    .event-card:hover .event-image img { transform: scale(1.05); }
    .image-fallback {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 80px;
      opacity: 0.5;
    }
    .event-date-badge {
      position: absolute;
      top: 16px;
      left: 16px;
      background: linear-gradient(135deg, #0095ff, #2563eb);
      color: #ffffff;
      padding: 10px 14px;
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      line-height: 1;
      box-shadow: 0 8px 20px rgba(0, 149, 255, 0.4);
    }
    .event-date-badge .day { font-size: 28px; font-weight: 900; }
    .event-date-badge .month { font-size: 12px; font-weight: 700; text-transform: uppercase; margin-top: 2px; }
    .event-info { padding: 24px; flex: 1; display: flex; flex-direction: column; }
    .event-info h3 { color: #ffffff; font-size: 20px; font-weight: 800; margin: 0 0 12px 0; }
    .event-location, .event-time { color: #94a3b8; font-size: 14px; margin: 0 0 6px 0; }
    .event-description { color: #cbd5e1; font-size: 14px; line-height: 1.6; margin: 12px 0 20px 0; flex: 1; }
    .btn-register {
      background: #25d366;
      color: #ffffff;
      border: none;
      padding: 14px;
      border-radius: 10px;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.25s ease;
      width: 100%;
    }
    .btn-register:hover { background: #128c7e; transform: translateY(-2px); }
    .no-events, .state-message { text-align: center; padding: 80px 20px; color: #94a3b8; }
    .no-events p { font-size: 18px; margin: 0 0 10px 0; }
    .no-events .subtitle { font-size: 14px; color: #64748b; }
    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid #2a2a2a;
      border-top: 4px solid #0095ff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
  `]
})
export class EventsComponent implements OnInit {
  events: any[] = [];
  loading = true;

  constructor(
    private productsService: ProductsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() { this.loadEvents(); }

  async loadEvents() {
    try {
      const result = await this.productsService.getEvents();
      this.events = Array.isArray(result.data) ? result.data.map((e: any) => ({ ...e, _imageError: false })) : [];
    } catch (err) {
      console.error('❌ Error cargando eventos:', err);
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  getDay(dateStr: string): string {
    if (!dateStr) return '--';
    const d = new Date(dateStr);
    return String(d.getDate()).padStart(2, '0');
  }

  getMonth(dateStr: string): string {
    if (!dateStr) return '';
    const months = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
    return months[new Date(dateStr).getMonth()];
  }

  registerEvent(event: any) {
    const message = `¡Hola! Quiero inscribirme en el evento: *${event.title}* del ${event.event_date}. ¿Cómo puedo registrarme?`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/573012680659?text=${encodedMessage}`, '_blank');
  }
}