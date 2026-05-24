import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastService } from '../../../../shared/common/services/toast.service';
import { ProductAttributesService } from '../../../services/product-attributes.service';
import { TagResponseViewModel } from '../../../../shared/common/models/TagResponseViewModel';

@Component({
  selector: 'app-tag-modal',
  templateUrl: './tag-modal.component.html',
  styleUrl: './tag-modal.component.scss'
})
export class TagModalComponent {
  context: string = 'Tag';
  action: string = 'Add';
  data?: TagResponseViewModel;
  private fb = new FormBuilder();

  formData = this.fb.group({
    name: [this.data?.name, [Validators.required, Validators.minLength(2), Validators.maxLength(50)]]
  });

  @Output() onClose: EventEmitter<TagResponseViewModel> = new EventEmitter<TagResponseViewModel>();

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
    this.pas.addTag(result).subscribe({
      next: (response: TagResponseViewModel) => {
        this.onClose.emit(response);
        this.bsModalRef.hide();
        this.toastService.success('Tag added successfully');
      },
      error: (error: any) => {
        console.log('Error adding tag:', error);
        this.toastService.error('Failed to add tag');
      }
    });
  }

  close(): void {
    this.bsModalRef.hide();
  }
}
