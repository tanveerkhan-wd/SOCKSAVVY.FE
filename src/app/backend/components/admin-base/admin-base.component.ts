import { Component, Input } from '@angular/core';
import { BreadcrumbItem } from '../../../shared/common/interface/BreadcrumbItemInterface';

@Component({
  selector: 'app-admin-base',
  templateUrl: './admin-base.component.html',
  styleUrl: './admin-base.component.scss'
})
export class AdminBaseComponent {
  isSidebarCollapsed = false;
  @Input() title: string = '';
  @Input() breadcrumbItems: BreadcrumbItem[] = [];
  @Input() showBackButton: boolean = false;
  @Input() backButtonUrl: string = '';

  collapsedChange(collapsed: boolean) {
    this.isSidebarCollapsed = collapsed;
  }
}
