import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SlugService {
  /**
   * Convierte un texto en un slug amigable para URLs
   * Ejemplo: "Tiza Premium" → "tiza-premium"
   */
  generateSlug(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')                          // Normaliza acentos
      .replace(/[\u0300-\u036f]/g, '')           // Quita acentos
      .replace(/[^a-z0-9]+/g, '-')               // Reemplaza no-alfanuméricos con guiones
      .replace(/^-+|-+$/g, '')                   // Quita guiones al inicio/final
      .replace(/--+/g, '-');                     // Quita guiones dobles
  }
}