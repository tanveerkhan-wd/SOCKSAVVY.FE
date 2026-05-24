import { Component, EventEmitter, Output } from '@angular/core';
import { BrandResponseViewModel } from '../../../../shared/common/models/BrandResponseViewModel';
import { FormBuilder, Validators } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastService } from '../../../../shared/common/services/toast.service';
import { ProductAttributesService } from '../../../services/product-attributes.service';

@Component({
  selector: 'app-brand-modal',
  templateUrl: './brand-modal.component.html',
  styleUrl: './brand-modal.component.scss'
})
export class BrandModalComponent {
  context: string = 'Brand';
  action: string = 'Add';
  data?: BrandResponseViewModel;
  private fb = new FormBuilder();
  logoFile?: any;

  formData = this.fb.group({
    name: [this.data?.name, [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
    logoUrl: [null, Validators.required],
    description: [this.data?.description],
  });

  @Output() onClose: EventEmitter<BrandResponseViewModel> = new EventEmitter<BrandResponseViewModel>();

  constructor(
    public bsModalRef: BsModalRef,
    private readonly toastService: ToastService,
    private readonly pas: ProductAttributesService
  ) {}

  ngOnInit(): void {

  }

  ngOnDestroy(): void {
  }

  onFileChange(event: any): void {
    this.logoFile = event.target.files[0];
    if (this.logoFile) {
      this.formData.patchValue({
        logoUrl: this.logoFile.name
      });
    }
  }

  save(): void {
    if (this.formData.valid) {
      const formDataToSend = new FormData();
      formDataToSend.append('name', this.formData.get('name')?.value || '');
      formDataToSend.append('description', this.formData.get('description')?.value || '');
      formDataToSend.append('Logo', this.logoFile, this.logoFile.name);

      this.addBrand(formDataToSend);
      this.bsModalRef.hide();
    } else {
      this.formData.markAllAsTouched();
    }
  }

  addBrand(result: FormData): void {
    this.pas.addBrand(result).subscribe({
      next: (response: BrandResponseViewModel) => {
        this.onClose.emit(response);
        this.bsModalRef.hide();
        this.toastService.success('Brand added successfully');
      },
      error: (error: any) => {
        console.log('Error adding brand:', error);
        this.toastService.error('Failed to add brand');
      }
    });
  }

  close(): void {
    this.bsModalRef.hide();
  }

  onFileSelected(file: File): void {
    this.logoFile = file;
    if (this.logoFile) {
      this.formData.patchValue({
        logoUrl: this.logoFile.name
      });
    }
    this.formData.markAsDirty();
  }

}
