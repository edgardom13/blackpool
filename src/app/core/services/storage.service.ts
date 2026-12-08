import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private bucketName = 'black-pool-images';

  constructor(private supabaseService: SupabaseService) {}

  /**
   * Sube una imagen a Supabase Storage y retorna la URL pública
   */
  async uploadImage(file: File, folder: string = 'uploads'): Promise<{ url: string | null; error: string | null }> {
    if (!file) {
      return { url: null, error: 'No se seleccionó ningún archivo' };
    }

    // Validar tipo
    if (!file.type.startsWith('image/')) {
      return { url: null, error: 'El archivo debe ser una imagen' };
    }

    // Validar tamaño (5MB)
    if (file.size > 5 * 1024 * 1024) {
      return { url: null, error: 'La imagen no puede superar 5MB' };
    }

    const supabase = this.supabaseService.getClient();

    // Generar nombre único
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    const extension = file.name.split('.').pop();
    const fileName = `${folder}/${timestamp}-${random}.${extension}`;

    try {
      const { data, error } = await supabase.storage
        .from(this.bucketName)
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) {
        console.error('❌ Error al subir:', error);
        return { url: null, error: error.message };
      }

      // Obtener URL pública
      const { data: publicUrl } = supabase.storage
        .from(this.bucketName)
        .getPublicUrl(fileName);

      console.log('✅ Imagen subida:', publicUrl.publicUrl);
      return { url: publicUrl.publicUrl, error: null };
    } catch (err: any) {
      console.error('❌ Excepción:', err);
      return { url: null, error: err.message || 'Error al subir la imagen' };
    }
  }

  /**
   * Elimina una imagen del bucket
   */
  async deleteImage(publicUrl: string): Promise<boolean> {
    const supabase = this.supabaseService.getClient();
    // Extraer la ruta del archivo desde la URL pública
    const pathMatch = publicUrl.match(/\/storage\/v1\/object\/public\/[^\/]+\/(.*)/);
    if (!pathMatch) return false;

    const filePath = pathMatch[1];
    const { error } = await supabase.storage
      .from(this.bucketName)
      .remove([filePath]);

    return !error;
  }
}