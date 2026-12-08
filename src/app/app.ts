import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <!-- Header fijo en la parte superior -->
    <app-header *ngIf="showHeaderFooter"></app-header>

    <!-- Main con padding superior para no quedar oculto tras el header fijo -->
    <main [class.full-screen]="!showHeaderFooter" [class.with-header]="showHeaderFooter">
      <router-outlet></router-outlet>
    </main>

    <!-- Footer solo en páginas públicas -->
    <app-footer *ngIf="showHeaderFooter"></app-footer>
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    main {
      flex: 1;
    }
    /* Compensa la altura del header fijo (~110px) */
    main.with-header {
      padding-top: 110px;
    }
    main.full-screen {
      display: flex;
      flex-direction: column;
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'Black Pool';
  showHeaderFooter = true;

  // Rutas donde NO se muestran header ni footer
  private hiddenRoutes = ['/dashboard', '/admin', '/login', '/register'];

  constructor(private router: Router) {}

  ngOnInit() {
    // Escuchar cada cambio de ruta
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.urlAfterRedirects || event.url;
        // Si la URL empieza con alguna ruta oculta, esconder header/footer
        this.showHeaderFooter = !this.hiddenRoutes.some(route => url.startsWith(route));
      });
  }
}