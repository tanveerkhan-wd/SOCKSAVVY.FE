import { Component, EventEmitter, Input, Output, TemplateRef } from '@angular/core';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})
export class FilterComponent {
  @Input() context : string = '';
  @Input() isAddButtonActive: boolean = true;
  @Input() isAddButtonDisabled: boolean = false;
  @Input() templates: { [key: string]: TemplateRef<any> } = {};

  @Output() onHandleAddButtonClick = new EventEmitter<void>();

  handleAddButtonClick(): void {
    this.onHandleAddButtonClick.emit();
  }

  get templateKeys() {
    return Object.keys(this.templates || {});
  }
}
