import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../shared/common/services/auth.service';

@Component({
  selector: 'app-side-nav-bar',
  templateUrl: './side-nav-bar.component.html',
  styleUrl: './side-nav-bar.component.scss'
})
export class SideNavBarComponent {
  isCollapsed = false;

  @Output() isCollapsedChange = new EventEmitter<boolean>();

  constructor(
    private router: Router,
    private readonly authService: AuthService
  ) {}

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
    this.isCollapsedChange.emit(this.isCollapsed);
  }

  logout() {
    this.authService.logout();
  }
}
