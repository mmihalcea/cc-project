import {Component, ElementRef, EventEmitter, Input, OnChanges, Output, signal, ViewChild} from '@angular/core';
import {CommonModule} from "@angular/common";
import {ToastService} from "../../shared/services/toast.service";
import {IonButton, IonIcon} from "@ionic/angular/standalone";

@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss'],
  imports: [
    CommonModule,
    IonButton,
    IonIcon,
  ]
})
export class FileUploadComponent implements OnChanges {

  imageName = signal('');
  fileSize = signal(0);
  uploadProgress = signal(0);
  imagePreview = signal('');
  @ViewChild('fileInput') fileInput: ElementRef | undefined;
  @Output() onFileUpload = new EventEmitter<string>();
  @Input() base64Image: string | null = null;
  selectedFile: File | null = null;
  uploadSuccess: boolean = false;
  uploadError: boolean = false;

  constructor(private toastService: ToastService) {
  }

  ngOnChanges(): void {
    if (this.base64Image) {
      this.imagePreview.set(`data:image/png;base64,${this.base64Image}`); // Update the preview
      this.imageName.set('Imagine');
      this.fileSize.set(this.calculateBase64Size(this.base64Image));
    }
  }


  // Handler for file input change
  onFileChange(event: any): void {
    const file = event.target.files[0] as File | null;
    this.uploadFile(file);
  }

  // Handler for file drop
  onFileDrop(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files[0] as File | null;
    this.uploadFile(file);
  }

  // Prevent default dragover behavior
  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  // Method to handle file upload
  uploadFile(file: File | null): void {
    if (file && file.type.startsWith('image/')) {
      if (file.size > 2.5 * 1024 * 1024) {
        this.toastService.presentToast("Marimea imaginii depaseste 2.5MB!", 'warning');
        return;
      }

      this.selectedFile = file;
      this.fileSize.set(Math.round(file.size / 1024)); // Set file size in KB

      const reader = new FileReader();
      reader.onload = (e) => {
        this.imagePreview.set(e.target?.result as string); // Set image preview URL
        this.onFileUpload.emit(String(reader.result).substring(String(reader.result).indexOf(",") + 1));
      };
      reader.readAsDataURL(file);

      this.uploadSuccess = true;
      this.uploadError = false;
      this.imageName.set(file.name); // Set image name
    } else {
      this.uploadSuccess = false;
      this.uploadError = true;
      this.toastService.presentToast("Selectati doar imagini!", "info");
    }
  }

  // Method to remove the uploaded image
  removeImage($event: Event): void {
    $event.stopPropagation();
    this.selectedFile = null;
    this.imageName.set('');
    this.fileSize.set(0);
    this.imagePreview.set('');
    this.uploadSuccess = false;
    this.uploadError = false;
    this.uploadProgress.set(0);
    this.onFileUpload.emit(undefined);
  }

  private calculateBase64Size(base64: string): number {
    // Calculates the size of the base64 string in kilobytes
    const stringLength = base64.length;
    const sizeInBytes = stringLength * 3 / 4 - (base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0);
    return Math.round(sizeInBytes / 1024); // Size in KB
  }


}
