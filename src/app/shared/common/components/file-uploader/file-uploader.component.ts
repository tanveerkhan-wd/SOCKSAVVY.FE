import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-file-uploader',
  templateUrl: './file-uploader.component.html',
  styleUrl: './file-uploader.component.scss'
})
export class FileUploaderComponent {
  @Input() label: string = 'Upload File';
  @Input() accept: string = '*';
  @Input() isRequired: boolean = false;
  @Output() fileSelected: EventEmitter<File> = new EventEmitter<File>();

  isDragOver = false;
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.setFile(input.files[0]);
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault(); // allow drop
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;

    if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      this.selectedFile = event.dataTransfer.files[0];
      this.setFile(event.dataTransfer.files[0]);
    }
  }

  clearFile(event: Event) {
    event.preventDefault();
    this.selectedFile = null;
    this.previewUrl = null;
    this.fileSelected.emit(undefined);
  }

  setFile(file: File) {
    this.selectedFile = file;
    this.fileSelected.emit(file);
    // preview image
    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result;
    };
    reader.readAsDataURL(file);
  }
}
