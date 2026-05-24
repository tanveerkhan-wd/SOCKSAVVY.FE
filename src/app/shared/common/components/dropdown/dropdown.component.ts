import { Component, ChangeDetectionStrategy, Input, Self } from '@angular/core';
import { NgControl, FormControl } from '@angular/forms';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DropdownComponent {
  @Input() label:string = '';
  @Input() options: any = [];
  @Input() placeholder: string = 'Select an option';
  @Input() disabled: boolean = false;
  @Input() multiselect: boolean = false;

  constructor(@Self() public ngControl: NgControl){
    this.ngControl.valueAccessor = this;
  }

  ngOnInit(): void {
    if (!this.options || !Array.isArray(this.options)) {
      this.options = [];
    }
  }

  writeValue(obj: any): void {}
  registerOnChange(fn: any): void {}
  registerOnTouched(fn: any): void {}

  get control(): FormControl {
    return this.ngControl.control as FormControl;
  }
}
