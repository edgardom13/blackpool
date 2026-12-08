import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StorageService } from '../../../core/services/storage.service';

@Component({
  selector: 'app-image-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="upload-wrapper">
      <!-- Zona de preview / drop -->
      <div 
        class="upload-zone" 
        [class.has-image]="previewUrl"
        [class.dragging]="isDragging"
        (click)="fileInput.click()"
        (dragover)="onDragOver($event)"
        (dragleave)="onDragLeave($event)"
        (drop)="onDrop($event)">
        
        <ng-container *ngIf="previewUrl; else emptyState">
          <img [src]="previewUrl" [alt]="'Preview'" class="preview-image">
          <button type="button" class="btn-remove" (click)="removeImage($event)">✕</button>
        </ng-container>

        <ng-template #emptyState>
          <div class="empty-content">
            <div class="upload-icon">📷</div>
            <p class="upload-text">
              <strong>Arrastra una imagen aquí</strong><br>
              o haz clic para seleccionar
            </p>
            <p class="upload-hint">PNG, JPG, WEBP · Máx 5MB</p>
          </div>
        </ng-template>

        <div *ngIf="uploading" class="uploading-overlay">
          <div class="spinner"></div>
          <p>Subiendo...</p>
        </div>
      </div>

      <!-- Input oculto -->
      <input 
        #fileInput
        type="file" 
        accept="image/*" 
        (change)="onFileSelected($event)" 
        hidden>

      <!-- Opción URL externa -->
      <div class="url-option">
        <input 
          type="text" 
          [(ngModel)]="externalUrl" 
          placeholder="O pega una URL de imagen..."
          (change)="onUrlChange()">
        <button type="button" (click)="onUrlChange()">Usar URL</button>
      </div>

      <!-- Error -->
      <div *ngIf="error" class="error-msg">{{ error }}</div>
    </div>
  `,
  styles: [`
    .upload-wrapper {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .upload-zone {
      position: relative;
      border: 2px dashed rgba(0, 149, 255, 0.4);
      border-radius: 12px;
      background: #06090e;
      min-height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      overflow: hidden;
      transition: all 0.25s ease;
    }
    .upload-zone:hover {
      border-color: #0095ff;
      background: #0a1220;
    }
    .upload-zone.dragging {
      border-color: #0095ff;
      background: rgba(0, 149, 255, 0.1);
      transform: scale(1.02);
    }
    .upload-zone.has-image {
      border-style: solid;
      border-color: #0095ff;
    }
    .preview-image {
      width: 100%;
      height: 100%;
      min-height: 180px;
      object-fit: cover;
      display: block;
    }
    .empty-content {
      text-align: center;
      color: #94a3b8;
      padding: 20px;
    }
    .upload-icon {
      font-size: 48px;
      margin-bottom: 12px;
      opacity: 0.7;
    }
    .upload-text {
      color: #e2e8f0;
      font-size: 14px;
      margin: 0 0 6px 0;
    }
    .upload-hint {
      color: #64748b;
      font-size: 12px;
      margin: 0;
    }
    .btn-remove {
      position: absolute;
      top: 10px;
      right: 10px;
      background: #ef4444;
      color: white;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 16px;
      font-weight: bold;
      transition: transform 0.2s;
    }
    .btn-remove:hover {
      transform: scale(1.1);
    }
    .uploading-overlay {
      position: absolute;
      inset: 0;
      background: rgba(6, 9, 14, 0.9);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #0095ff;
      gap: 12px;
    }
    .spinner {
      width: 36px;
      height: 36px;
      border: 3px solid #1e293b;
      border-top-color: #0095ff;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .url-option {
      display: flex;
      gap: 8px;
    }
    .url-option input {
      flex: 1;
      background: #06090e;
      border: 1px solid rgba(148, 163, 184, 0.2);
      color: #ffffff;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 13px;
    }
    .url-option input:focus {
      outline: none;
      border-color: #0095ff;
    }
    .url-option button {
      background: #1e293b;
      color: #ffffff;
      border: none;
      padding: 8px 16px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 600;
      transition: background 0.2s;
    }
    .url-option button:hover {
      background: #334155;
    }
    .error-msg {
      color: #ef4444;
      font-size: 12px;
    }
  `]
})
export class ImageUploadComponent implements OnInit {
  @Input() currentUrl: string = '';
  @Output() urlChange = new EventEmitter<string>();

  previewUrl = '';
  externalUrl = '';
  uploading = false;
  isDragging = false;
  error = '';

  constructor(private storageService: StorageService) {}

  ngOnInit() {
    if (this.currentUrl) {
      this.previewUrl = this.currentUrl;
      this.externalUrl = this.currentUrl;
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.handleFile(input.files[0]);
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    const file = event.dataTransfer?.files[0];
    if (file) this.handleFile(file);
  }

  async handleFile(file: File) {
    this.error = '';
    this.uploading = true;

    // Preview local inmediato
    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewUrl = e.target?.result as string;
    };
    reader.readAsDataURL(file);

    const { url, error } = await this.storageService.uploadImage(file);

    this.uploading = false;

    if (error) {
      this.error = error;
      this.previewUrl = this.currentUrl || '';
      return;
    }

    if (url) {
      this.previewUrl = url;
      this.externalUrl = url;
      this.urlChange.emit(url);
    }
  }

  onUrlChange() {
    if (this.externalUrl && this.externalUrl.trim()) {
      this.previewUrl = this.externalUrl.trim();
      this.urlChange.emit(this.previewUrl);
    }
  }

  removeImage(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.previewUrl = '';
    this.externalUrl = '';
    this.urlChange.emit('');
  }
}