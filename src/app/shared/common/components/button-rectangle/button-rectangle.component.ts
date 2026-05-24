import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button-rectangle',
  templateUrl: './button-rectangle.component.html',
  styleUrl: './button-rectangle.component.scss'
})
export class ButtonRectangleComponent {
  @Input() title: string = '';
  @Input() icon: string = 'plus-lg';
  @Input() disabled: boolean = false;
  @Input() type: string = 'button';
  @Input() color: string = 'primary';
  @Input() size: string = 'md';
  @Input() href: string = '';
  @Input() target: string = '_self';
  @Input() rel: string = 'noopener noreferrer';
  @Input() isLoading: boolean = false;
  @Input() isActive: boolean = false;
  @Input() isFullWidth: boolean = false;
  @Input() isRounded: boolean = false;
  @Input() isTransparent: boolean = false;
}
