import { Component, Input } from '@angular/core';
import { BreadcrumbItem } from '../../../../shared/common/interface/BreadcrumbItemInterface';

@Component({
  selector: 'app-top-nav-bar',
  templateUrl: './top-nav-bar.component.html',
  styleUrl: './top-nav-bar.component.scss'
})
export class TopNavBarComponent {
  @Input() title: string = '';
  @Input() breadcrumbItems: BreadcrumbItem[] = [];
  @Input() showBackButton: boolean = false;
  @Input() backButtonUrl: string = '';
}
