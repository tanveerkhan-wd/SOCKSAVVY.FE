import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastService } from '../../../../shared/common/services/toast.service';
import { ProductAttributesService } from '../../../services/product-attributes.service';
import { ColorResponseViewModel } from '../../../../shared/common/models/ColorResponseViewModel';

@Component({
  selector: 'app-color-modal',
  templateUrl: './color-modal.component.html',
  styleUrl: './color-modal.component.scss'
})
export class ColorModalComponent {
  context: string = 'Color';
  action: string = 'Add';
  data?: ColorResponseViewModel;
  private fb = new FormBuilder();

  formData = this.fb.group({
    name: [this.data?.name, [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
    hexCode: [this.data?.hexCode, [Validators.required]]
  });

  @Output() onClose: EventEmitter<ColorResponseViewModel> = new EventEmitter<ColorResponseViewModel>();

  constructor(
    public bsModalRef: BsModalRef,
    private readonly toastService: ToastService,
    private readonly pas: ProductAttributesService
  ) {}

  ngOnInit(): void {
    if (this.action === 'edit' && this.data) {
      this.formData.patchValue(this.data);
    }
  }

  ngOnDestroy(): void {
  }

  save(): void {
    if (this.formData.valid) {
      const result = this.formData.value;
      this.addColor(result);
      this.bsModalRef.hide();
    } else {
      this.formData.markAllAsTouched();
    }
  }

  addColor(result: any): void {
    this.pas.addColor(result).subscribe({
      next: (response: ColorResponseViewModel) => {
        this.onClose.emit(response);
        this.bsModalRef.hide();
        this.toastService.success('Color added successfully');
      },
      error: (error: any) => {
        console.log('Error adding color:', error);
        this.toastService.error('Failed to add color');
      }
    });
  }

  close(): void {
    this.bsModalRef.hide();
  }
}
