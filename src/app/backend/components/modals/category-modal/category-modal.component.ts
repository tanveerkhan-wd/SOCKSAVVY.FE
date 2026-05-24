import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastService } from '../../../../shared/common/services/toast.service';
import { ProductAttributesService } from '../../../services/product-attributes.service';
import { CategoryResponseViewModel } from '../../../../shared/common/models/CategoryResponseViewModel';

@Component({
  selector: 'app-category-modal',
  templateUrl: './category-modal.component.html',
  styleUrl: './category-modal.component.scss'
})
export class CategoryModalComponent {
  context: string = 'Category';
  action: string = 'Add';
  data?: CategoryResponseViewModel;
  private fb = new FormBuilder();

  formData = this.fb.group({
    name: [this.data?.name, [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
    description: [this.data?.description],
  });

  @Output() onClose: EventEmitter<CategoryResponseViewModel> = new EventEmitter<CategoryResponseViewModel>();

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
    this.pas.addCategory(result).subscribe({
      next: (response: CategoryResponseViewModel) => {
        this.onClose.emit(response);
        this.bsModalRef.hide();
        this.toastService.success('Category added successfully');
      },
      error: (error: any) => {
        console.log('Error adding category:', error);
        this.toastService.error('Failed to add category');
      }
    });
  }

  close(): void {
    this.bsModalRef.hide();
  }
}
