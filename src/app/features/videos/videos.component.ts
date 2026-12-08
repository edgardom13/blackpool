import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ProductsService } from '../../core/services/products.service';

@Component({
  selector: 'app-videos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="videos-hero">
      <div class="container">
        <h1>Videos <span>Black Pool</span></h1>
        <p>Tutoriales, jugadas épicas y contenido de billar</p>
      </div>
    </section>

    <section class="videos-content">
      <div class="container">
        <!-- Loading -->
        <div *ngIf="loading" class="state-message">
          <div class="spinner"></div>
          <p>Cargando videos...</p>
        </div>

        <!-- Videos desde Supabase -->
        <div *ngIf="!loading" class="videos-grid">
          <div class="video-card" *ngFor="let video of videos">
            <div class="video-container">
              <iframe 
                [src]="video.safeUrl" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
              </iframe>
            </div>
            <div class="video-info">
              <h3>{{ video.title }}</h3>
              <p class="video-description">{{ video.description }}</p>
            </div>
          </div>
        </div>

        <!-- Sin videos -->
        <div *ngIf="!loading && videos.length === 0" class="no-videos">
          <p>No hay videos disponibles todavía.</p>
          <p class="subtitle">¡Pronto subiremos contenido nuevo!</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .videos-hero {
      background: radial-gradient(circle at 70% 40%, rgba(0, 149, 255, 0.22), transparent 60%), linear-gradient(135deg, #05070b, #0c1829);
      padding: 56px 0;
      text-align: center;
      border-bottom: 1px solid rgba(56, 189, 248, 0.14);
    }
    .videos-hero h1 {
      color: #ffffff;
      font-size: clamp(32px, 4.5vw, 48px);
      font-weight: 900;
      font-style: italic;
      margin: 0 0 10px 0;
    }
    .videos-hero h1 span { color: #0095ff; }
    .videos-hero p { color: #94a3b8; font-size: 16px; margin: 0; }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .videos-content {
      padding: 60px 0 80px;
      background: #06090e;
      min-height: 60vh;
    }
    .videos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 24px;
    }
    .video-card {
      background: #101722;
      border: 1px solid rgba(148, 163, 184, 0.15);
      border-radius: 16px;
      overflow: hidden;
      transition: all 0.3s ease;
    }
    .video-card:hover {
      border-color: #0095ff;
      box-shadow: 0 10px 30px rgba(0, 149, 255, 0.15);
      transform: translateY(-4px);
    }
    .video-container {
      position: relative;
      padding-bottom: 56.25%;
      height: 0;
      overflow: hidden;
    }
    .video-container iframe {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }
    .video-info {
      padding: 20px;
    }
    .video-info h3 {
      color: #ffffff;
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .video-description {
      color: #94a3b8;
      font-size: 14px;
      line-height: 1.6;
      margin: 0;
    }
    .state-message, .no-videos {
      text-align: center;
      padding: 80px 20px;
      color: #94a3b8;
    }
    .no-videos p { font-size: 18px; margin: 0 0 10px 0; }
    .no-videos .subtitle { font-size: 14px; color: #64748b; }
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

    @media (max-width: 768px) {
      .videos-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class VideosComponent implements OnInit {
  videos: any[] = [];
  loading = true;

  constructor(
    private sanitizer: DomSanitizer,
    private productsService: ProductsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadVideos();
  }

  async loadVideos() {
    try {
      const result = await this.productsService.getVideos();
      const videosData = Array.isArray(result.data) ? result.data : [];
      
      // Convertir URLs de YouTube en URLs seguras para iframe
      this.videos = videosData.map((video: any) => ({
        ...video,
        safeUrl: this.sanitizer.bypassSecurityTrustResourceUrl(video.youtube_url)
      }));
      
      console.log('✅ Videos cargados:', this.videos.length);
    } catch (err) {
      console.error('❌ Error cargando videos:', err);
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }
}