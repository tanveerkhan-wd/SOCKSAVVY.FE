import { ToastService } from './../../../shared/common/services/toast.service';
import { Component } from '@angular/core';
import { BreadcrumbItem } from '../../../shared/common/interface/BreadcrumbItemInterface';
import { UserService } from '../../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UserResponseViewModel } from '../../../shared/common/models/UserResponseViewModel';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.scss'
})
export class UserDetailsComponent {
  breadcrumbItems: BreadcrumbItem[] = [];
  title: string = 'User Details';
  user: UserResponseViewModel = new UserResponseViewModel();

  constructor(
    private readonly userService: UserService,
    private readonly router: Router,
    private activatedRoute: ActivatedRoute,
    private readonly toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.initializeBreadcrumb();
    this.getUserDetails();
  }

  getUserDetails(): void {
    const userId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    if (isNaN(userId)) {
      this.toastService.error('Invalid user ID');
      return;
    }
    this.userService.getUserDetails(userId).subscribe({
      next: (response: UserResponseViewModel) => {
        this.user = response;
      },
      error: (error: any) => {
        this.toastService.error('Failed to load user details');
        console.error('Error fetching user details:', error);
        this.router.navigate(['/admin/users']);
      }
    });
  }

  initializeBreadcrumb(): void {
    this.breadcrumbItems = [
      { label: 'Users', url: '/admin/users', icon: 'bi bi-people-fill' },
      { label: 'User Details', active: true, icon: 'bi bi-person-fill', disabled: true }
    ];
  }

}
