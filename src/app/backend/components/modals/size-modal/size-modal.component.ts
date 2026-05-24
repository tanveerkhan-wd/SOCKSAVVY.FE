import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastService } from '../../../../shared/common/services/toast.service';
import { ProductAttributesService } from '../../../services/product-attributes.service';
import { SizeResponseViewModel } from '../../../../shared/common/models/SizeResponseViewModel';

@Component({
  selector: 'app-size-modal',
  templateUrl: './size-modal.component.html',
  styleUrl: './size-modal.component.scss'
})
export class SizeModalComponent {
  context: string = 'Size';
  action: string = 'Add';
  data?: SizeResponseViewModel;
  private fb = new FormBuilder();

  formData = this.fb.group({
    name: [this.data?.name, [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
    region: [this.data?.region]
  });

  @Output() onClose: EventEmitter<SizeResponseViewModel> = new EventEmitter<SizeResponseViewModel>();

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
      this.addNewData(result);
      this.bsModalRef.hide();
    } else {
      this.formData.markAllAsTouched();
    }
  }

  addNewData(result: any): void {
    this.pas.addSize(result).subscribe({
      next: (response: SizeResponseViewModel) => {
        this.onClose.emit(response);
        this.bsModalRef.hide();
        this.toastService.success('Size added successfully');
      },
      error: (error: any) => {
        console.log('Error adding size:', error);
        this.toastService.error('Failed to add size');
      }
    });
  }

  close(): void {
    this.bsModalRef.hide();
  }
}
